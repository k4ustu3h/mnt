# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project partially follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

- `Added` - for new features.
- `Changed` - for changes in existing functionality.
- `Improved` - for enhancements or optimizations in existing functionality.
- `Removed` - for features that have been removed.
- `Fixed` - for any bug fixes.
- `Localized` - for updates related to translations, localization, or internationalization.
- `Other` - for technical updates.

## [v1.1.1](https://github.com/k4ustu3h/mnt/compare/v1.1.0...v1.1.1) - August 12, 2026

### Added

- Added a linear wavy progress indicator on the loading screen showing downloaded size and percentage during slow high-resolution wallpaper downloads ([@k4ustu3h](https://github.com/k4ustu3h)) ([ea4fb6d](https://github.com/k4ustu3h/mnt/commit/ea4fb6dfd081e15f512fe59b15579e9ff31651ca))
- Added a `Cancel Loading` button to abort ongoing wallpaper downloads and fall back to the previous wallpaper ([@k4ustu3h](https://github.com/k4ustu3h)) ([d106172](https://github.com/k4ustu3h/mnt/commit/d1061724f7df1735be2db7f19341b65d482115a1))
- Added automatic Lorem Picsum fallback when NASA APOD fails or is cancelled with no cached fallback wallpaper available ([@k4ustu3h](https://github.com/k4ustu3h)) ([244735b](https://github.com/k4ustu3h/mnt/commit/244735bcd4b201517fc3191d2a122d99c2b508d6))
- Added a `Sponsor on GitHub` button in the About section and configured `.github/FUNDING.yml` ([@k4ustu3h](https://github.com/k4ustu3h)) ([7238762](https://github.com/k4ustu3h/mnt/commit/72387621e5b70e233cd3ad29b21b146621577836)), ([54f8a12](https://github.com/k4ustu3h/mnt/commit/54f8a12c0fbd0ca4db4e955d81afd96dc5c84772))

### Improved

- Modularized wallpaper fetching, streaming download, cache management, refresh evaluation, and theme extraction into dedicated utilities (`src/utils/wallpaper/*`) and `useWallpaperTheme` ([@k4ustu3h](https://github.com/k4ustu3h)) ([27a33d4](https://github.com/k4ustu3h/mnt/commit/27a33d41f9595851a8ed507d49cf258d66e6f4f1)), ([ec9c1df](https://github.com/k4ustu3h/mnt/commit/ec9c1dfa0122f0c7a3426353fab41d5abeac5526)), ([bf40e03](https://github.com/k4ustu3h/mnt/commit/bf40e0335ff0515d348cb2aeb9902f54f6ffaade))

### Fixed

- Fixed NASA APOD cache handling when `media_type` is not an image by reusing the cached APOD wallpaper instead of failing ([@k4ustu3h](https://github.com/k4ustu3h)) ([57e77ef](https://github.com/k4ustu3h/mnt/commit/57e77efa8bc89dc04143c2a460750f1af2ec1c99))
- Fixed progress indicator flickering on the loading screen by ignoring decreasing progress updates ([@k4ustu3h](https://github.com/k4ustu3h)) ([a2fc3e8](https://github.com/k4ustu3h/mnt/commit/a2fc3e87e3e93691a18e238f9e08a37677d2ad43))
- Fixed wallpaper fetch timeout clearing prematurely after stream completion instead of once the fetch headers arrive ([@k4ustu3h](https://github.com/k4ustu3h)) ([02ff790](https://github.com/k4ustu3h/mnt/commit/02ff790835bd0807f56871db50fb3dd1b301fd94))
- Fixed progress indicator width in the loading screen container (`width: "100%"`) ([@k4ustu3h](https://github.com/k4ustu3h)) ([7a056cd](https://github.com/k4ustu3h/mnt/commit/7a056cdde1fd139773b53a2b274afc36eb19567b))

### Other

- Removed leftover debug console logging from `LoadingScreen.jsx` ([@k4ustu3h](https://github.com/k4ustu3h)) ([3c43c16](https://github.com/k4ustu3h/mnt/commit/3c43c16f00835ec3f92c819e79e57b58eec52a14))
- Updated dependencies ([@k4ustu3h](https://github.com/k4ustu3h)) ([e9f9c99](https://github.com/k4ustu3h/mnt/commit/e9f9c996f92e2bf3b8b0c7138ca25aaaf4b7041d)), ([3a0b3bf](https://github.com/k4ustu3h/mnt/commit/3a0b3bf6a2a3b98c338a3b6b622917226f85648f))

## [v1.1.0](https://github.com/k4ustu3h/mnt/compare/v1.0.0...v1.1.0) - August 3, 2026

### Added

- Added Theme Contrast options (`Standard`, `Medium`, `High`) under Accessibility settings in the Drawer ([@k4ustu3h](https://github.com/k4ustu3h)) ([706f1a4](https://github.com/k4ustu3h/mnt/commit/706f1a4a964b0f952930ff95640d01f141b0b967))
- Added custom local wallpaper upload option in Wallpaper settings ([@k4ustu3h](https://github.com/k4ustu3h)) ([1174d46](https://github.com/k4ustu3h/mnt/commit/1174d4611c6f7a22d55e3fd08ede9f57241eca6a))
- Added NASA Astronomy Picture of the Day (APOD) as a wallpaper source ([@k4ustu3h](https://github.com/k4ustu3h)) ([327d6a0](https://github.com/k4ustu3h/mnt/commit/327d6a02db180b8db351269f3107f2e8c42e0bab))
- Added a wallpaper explanation overlay card and `View more info` tooltip to the wallpaper info button when using APOD ([@k4ustu3h](https://github.com/k4ustu3h)) ([2b219bf](https://github.com/k4ustu3h/mnt/commit/2b219bf93e309ae20a4b03851134b11134a0a26b)), ([28a1829](https://github.com/k4ustu3h/mnt/commit/28a18296ee5aeb4e78d08405414dbeb67eb635b9))
- Added Firefox (`gecko`) extension metadata in `manifest.json` ([@k4ustu3h](https://github.com/k4ustu3h)) ([9ab17d3](https://github.com/k4ustu3h/mnt/commit/9ab17d385e6a61d552a0b1ab2e8e57e8aa6e928e))

### Changed

- Changed `WallpaperInfo` to use an `M3eSplitButton` ([@k4ustu3h](https://github.com/k4ustu3h)) ([6e8eaa1](https://github.com/k4ustu3h/mnt/commit/6e8eaa1ef93984b70fc7324160c90864c196b472))

### Improved

- Split `SettingsContext` into separate `ThemeContext`, `UIContext`, `WallpaperContext`, and `WidgetContext` providers with dedicated hooks ([@k4ustu3h](https://github.com/k4ustu3h)) ([db6b4a6](https://github.com/k4ustu3h/mnt/commit/db6b4a67919503d98c54763b08ca1f7caef67e26))

### Removed

- Removed the `Default New Tab` button from the Drawer when running on Firefox ([@k4ustu3h](https://github.com/k4ustu3h)) ([92886b7](https://github.com/k4ustu3h/mnt/commit/92886b76947fbfbda25d3e701676a9f4a02a0413))
- Removed the wallpaper info attribution button when using a locally uploaded wallpaper ([@k4ustu3h](https://github.com/k4ustu3h)) ([be1a0e8](https://github.com/k4ustu3h/mnt/commit/be1a0e8df5237b224446d50bea66d2a07c829ee6))
- Removed the default `"User"` placeholder from `Greeting` and `UsernameField` when no display name is set ([@k4ustu3h](https://github.com/k4ustu3h)) ([feaa413](https://github.com/k4ustu3h/mnt/commit/feaa4133f282c2f33de464338f5466fc9f6f99e2))

### Fixed

- Fixed APOD author attribution in `WallpaperInfo` to display `copyright` (falling back to `"NASA APOD"`) instead of the image title ([@k4ustu3h](https://github.com/k4ustu3h)) ([4eeaf45](https://github.com/k4ustu3h/mnt/commit/4eeaf450f697b68d2509376b7c76501533880657)), ([2b219bf](https://github.com/k4ustu3h/mnt/commit/2b219bf93e309ae20a4b03851134b11134a0a26b))

### Other

- Added GPL-3.0 `LICENSE` file ([@k4ustu3h](https://github.com/k4ustu3h)) ([861bd90](https://github.com/k4ustu3h/mnt/commit/861bd906edea5da2a8b3294be47783b37de9ce2d))
- Docs: Added Chrome Web Store, Mozilla Add-ons, and Microsoft Edge store badges, browser installation instructions (Chrome, Edge, Brave, Firefox), and updated feature documentation in `README.md` ([@k4ustu3h](https://github.com/k4ustu3h)) ([4e0ceac](https://github.com/k4ustu3h/mnt/commit/4e0ceac7b2a7881ba8a123513d16e9950d734974)), ([7d33f39](https://github.com/k4ustu3h/mnt/commit/7d33f39192c9f48869c97ec6f262311d8bba9159)), ([a5818f8](https://github.com/k4ustu3h/mnt/commit/a5818f846deb6fa61c02d3d69527f6e911d11ab0)), ([38e024c](https://github.com/k4ustu3h/mnt/commit/38e024ca5f99cfea6edb6e6222d7ebf0db1e9817)), ([8a307d8](https://github.com/k4ustu3h/mnt/commit/8a307d8dabcfcedfbfd06bc3564eb4d2a380e0eb))
- Updated dependencies ([@k4ustu3h](https://github.com/k4ustu3h)) ([152eb9f](https://github.com/k4ustu3h/mnt/commit/152eb9fbf5a5a82e95fbd1116e2b4ba9e6c964d4))

---

## [v1.0.0](https://github.com/k4ustu3h/mnt/releases/tag/v1.0.0) - June 25, 2026
