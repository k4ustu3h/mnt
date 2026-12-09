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
