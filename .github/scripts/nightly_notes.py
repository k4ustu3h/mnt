#!/usr/bin/env python3
import json
import os
import re
import subprocess
import urllib.request

FIELD_SEP = "\x1f"

SECTION_ORDER = [
    "Added",
    "Changed",
    "Improved",
    "Removed",
    "Fixed",
    "Localized",
    "Other",
]

TYPE_TO_SECTION = {
    "feat": "Added",
    "change": "Changed",
    "changed": "Changed",
    "improve": "Improved",
    "perf": "Improved",
    "refactor": "Improved",
    "style": "Improved",
    "remove": "Removed",
    "removed": "Removed",
    "revert": "Removed",
    "fix": "Fixed",
    "i18n": "Localized",
    "l10n": "Localized",
    "locale": "Localized",
    "localize": "Localized",
    "build": "Other",
    "chore": "Other",
    "ci": "Other",
    "docs": "Other",
    "test": "Other",
}

COMMIT_TYPE_RE = re.compile(r"^([a-zA-Z0-9_-]+)(?:\([^)]*\))?!?:")
MERGE_COMMIT_TITLES = {"chore: update dependencies"}


def run(cmd: list[str]) -> str:
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return ""
    return result.stdout.strip()


def get_repo_from_remote() -> str:
    remote_url = run(["git", "remote", "get-url", "origin"])
    match = re.search(r"github\.com[:/]([^/]+/[^/.]+?)(?:\.git)?$", remote_url)
    return match.group(1) if match else ""


def parse_semver(tag: str) -> tuple[int, ...]:
    nums = re.findall(r"\d+", tag)
    return tuple(int(n) for n in nums)


def get_latest_tag(repo: str) -> str:
    # 1. Try local git tags first (available when checked out with fetch-depth: 0)
    local_tags = run(["git", "tag", "--list", "v*", "--sort=-version:refname"])
    for line in local_tags.splitlines():
        name = line.strip()
        if name and "nightly" not in name:
            return name

    # 2. Try GitHub CLI
    gh_tags = run(["gh", "api", f"repos/{repo}/tags", "--jq", ".[].name"])
    if gh_tags:
        candidates = [
            t.strip()
            for t in gh_tags.splitlines()
            if t.strip().startswith("v") and "nightly" not in t
        ]
        if candidates:
            return max(candidates, key=parse_semver)

    # 3. Try GitHub REST API via urllib
    token = os.getenv("GITHUB_TOKEN")
    headers = {"User-Agent": "nightly-notes-script"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    try:
        req = urllib.request.Request(
            f"https://api.github.com/repos/{repo}/tags",
            headers=headers,
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            data = json.loads(resp.read().decode())
            candidates = [
                item.get("name", "")
                for item in data
                if item.get("name", "").startswith("v")
                and "nightly" not in item.get("name", "")
            ]
            if candidates:
                return max(candidates, key=parse_semver)
    except Exception:
        pass

    # 4. Try git ls-remote origin
    remote_refs = run(["git", "ls-remote", "--tags", "--refs", "origin", "v*"])
    if remote_refs:
        candidates = []
        for line in remote_refs.splitlines():
            ref = line.split("\t")[-1]
            name = ref.replace("refs/tags/", "").strip()
            if name.startswith("v") and "nightly" not in name:
                candidates.append(name)
        if candidates:
            return max(candidates, key=parse_semver)

    return ""


def get_github_logins_from_compare(
    repo: str, latest_tag: str, head_sha: str
) -> dict[str, str]:
    if not latest_tag or not head_sha:
        return {}

    logins: dict[str, str] = {}
    compare_json = run([
        "gh",
        "api",
        f"repos/{repo}/compare/{latest_tag}...{head_sha}",
        "--jq",
        r'.commits[] | "\(.sha)\t\(.author.login // "")"',
    ])
    if compare_json:
        for line in compare_json.splitlines():
            parts = line.split("\t", 1)
            if len(parts) == 2 and parts[1].strip():
                logins[parts[0].strip()] = parts[1].strip()
        return logins

    token = os.getenv("GITHUB_TOKEN")
    headers = {"User-Agent": "nightly-notes-script"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    try:
        req = urllib.request.Request(
            f"https://api.github.com/repos/{repo}/compare/{latest_tag}...{head_sha}",
            headers=headers,
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            data = json.loads(resp.read().decode())
            for item in data.get("commits", []):
                sha = item.get("sha", "")
                login = (item.get("author") or {}).get("login")
                if sha and login:
                    logins[sha] = login
    except Exception:
        pass

    return logins


def get_commits(repo: str, latest_tag: str, head_sha: str) -> list[dict]:
    fmt = f"%s{FIELD_SEP}%an{FIELD_SEP}%h{FIELD_SEP}%H"
    if latest_tag:
        output = run(["git", "log", f"{latest_tag}..HEAD", f"--format={fmt}"])
    else:
        output = run(["git", "log", "--since=24 hours ago", f"--format={fmt}"])

    if not output:
        return []

    compare_logins = get_github_logins_from_compare(repo, latest_tag, head_sha)
    commits = []

    for line in output.splitlines():
        if not line.strip():
            continue

        parts = line.split(FIELD_SEP)
        title = parts[0].strip() if len(parts) > 0 else ""
        git_author = parts[1].strip() if len(parts) > 1 else "unknown"
        short_hash = parts[2].strip() if len(parts) > 2 else ""
        full_hash = parts[3].strip() if len(parts) > 3 else short_hash

        login = compare_logins.get(full_hash, "")
        pr_number = ""

        pr_match = re.search(r"\(#(\d+)\)\s*$", title)
        if pr_match:
            pr_number = pr_match.group(1)
            if not login:
                pr_login = run([
                    "gh",
                    "pr",
                    "view",
                    pr_number,
                    "-R",
                    repo,
                    "--json",
                    "author",
                    "--jq",
                    ".author.login",
                ])
                if pr_login and pr_login.lower() != "null":
                    login = pr_login

        if not login and full_hash and not compare_logins:
            commit_login = run([
                "gh",
                "api",
                f"repos/{repo}/commits/{full_hash}",
                "--jq",
                ".author.login",
            ])
            if commit_login and commit_login.lower() != "null":
                login = commit_login

        commits.append({
            "title": title,
            "author": login or git_author,
            "is_github_login": bool(login),
            "short_hash": short_hash,
            "full_hash": full_hash,
            "pr_number": pr_number,
        })

    return commits


def get_commit_section(title: str) -> str:
    match = COMMIT_TYPE_RE.match(title.strip())
    if not match:
        return "Other"
    commit_type = match.group(1).lower()
    return TYPE_TO_SECTION.get(commit_type, "Other")


def get_clean_title(title: str, pr_number: str) -> str:
    if pr_number:
        return re.sub(r"\s*\(#\d+\)\s*$", "", title)
    return title


def format_author(commit: dict) -> str:
    author = commit["author"]
    return f"@{author}" if commit["is_github_login"] else author


def format_commit_ref(repo: str, commit: dict) -> str:
    if commit["pr_number"]:
        return f"[#{commit['pr_number']}](https://github.com/{repo}/pull/{commit['pr_number']})"
    return f"[`{commit['short_hash']}`](https://github.com/{repo}/commit/{commit['full_hash']})"


def format_commit_line(repo: str, commits: list[dict]) -> str:
    first = commits[0]
    clean_title = get_clean_title(first["title"], first["pr_number"])
    authors = ", ".join(dict.fromkeys(format_author(c) for c in commits))
    refs = ", ".join(format_commit_ref(repo, c) for c in commits)
    return f"- {clean_title} by {authors} in {refs}"


def collapse_repeated_commits(commits: list[dict]) -> list[list[dict]]:
    merged_buckets: dict[str, list[dict]] = {}
    entries: list[list[dict]] = []

    for commit in commits:
        clean_title = get_clean_title(commit["title"], commit["pr_number"]).strip()
        key = clean_title.lower()
        if key in MERGE_COMMIT_TITLES:
            if key not in merged_buckets:
                bucket: list[dict] = []
                merged_buckets[key] = bucket
                entries.append(bucket)
            merged_buckets[key].append(commit)
        else:
            entries.append([commit])

    return entries


def generate_notes() -> str:
    repo = os.getenv("GH_REPO") or get_repo_from_remote() or "k4ustu3h/mnt"
    head_sha = os.getenv("GITHUB_SHA") or run(["git", "rev-parse", "HEAD"]) or ""
    short_sha = head_sha[:7] if head_sha else "unknown"
    branch = (
        os.getenv("GITHUB_REF_NAME")
        or run(["git", "rev-parse", "--abbrev-ref", "HEAD"])
        or "main"
    )

    latest_tag = get_latest_tag(repo)
    commits = get_commits(repo, latest_tag, head_sha)

    if not commits:
        return "No changes in this nightly build."

    total_commits = len(commits)
    dep_commits = [
        c
        for c in commits
        if any(
            word in c["title"].lower()
            for word in ("dependenc", "update dependency", "bump")
        )
    ]
    contributors = {c["author"] for c in commits if c["author"]}

    commit_label = "commit" if total_commits == 1 else "commits"
    contributor_label = "contributor" if len(contributors) == 1 else "contributors"

    lines = [
        f"Build: `{short_sha}` \u2022 Branch: `{branch}`\n",
        "### Summary",
    ]
    if latest_tag:
        lines.append(f"- **{total_commits} {commit_label}** since `{latest_tag}`")
    else:
        lines.append(f"- **{total_commits} {commit_label}** merged")

    if dep_commits:
        dep_label = "dependency update" if len(dep_commits) == 1 else "dependency updates"
        lines.append(f"- **{len(dep_commits)} {dep_label}** applied")

    lines.append(f"- **{len(contributors)} {contributor_label}** participated")

    grouped_commits: dict[str, list[dict]] = {section: [] for section in SECTION_ORDER}
    for commit in commits:
        section = get_commit_section(commit["title"])
        grouped_commits[section].append(commit)

    for section in SECTION_ORDER:
        section_commits = grouped_commits[section]
        if not section_commits:
            continue
        lines.append(f"\n### {section}")
        for entry in collapse_repeated_commits(section_commits):
            lines.append(format_commit_line(repo, entry))

    if latest_tag:
        lines.append(
            f"\nFull Changelog: [{latest_tag}...nightly](https://github.com/{repo}/compare/{latest_tag}...nightly)"
        )

    return "\n".join(lines)


if __name__ == "__main__":
    print(generate_notes())
