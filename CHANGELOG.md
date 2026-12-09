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

## [v1.3.0](https://github.com/k4ustu3h/mnt/compare/v1.2.0...v1.3.0) - December 9, 2026

### Added

- Added a `Searchbar` component in `Widgets` built with `M3eSearchBar`, along with a `Show Searchbar` toggle under a new `Search` settings section (`SearchItem`) and `showSearchbar` state in `WidgetContext` ([@k4ustu3h](https://github.com/k4ustu3h)) ([d847639](https://github.com/k4ustu3h/mnt/commit/d847639602be818da75532433b5be1170425db98)), ([5b7b1fb](https://github.com/k4ustu3h/mnt/commit/5b7b1fb4212c98c6369334941461f3053b50fdca))
- Added `SearchContext`, `useSearch`, `searchProviders.js`, and a `SearchOptions` selector supporting Google, DuckDuckGo, Bing, YouTube, and Wikipedia ([@k4ustu3h](https://github.com/k4ustu3h)) ([960ff15](https://github.com/k4ustu3h/mnt/commit/960ff1516a8b4f706fccaded9c3313088fc7f96c))

### Improved

- Updated `Searchbar` to display a dynamic leading icon (including a custom `Bing` icon) and placeholder matching the active search provider, and disabled `SearchOptions` when the searchbar is hidden ([@k4ustu3h](https://github.com/k4ustu3h)) ([b3106fc](https://github.com/k4ustu3h/mnt/commit/b3106fc57b340655eb463d2dcf1f000421165d8e)), ([0cddab0](https://github.com/k4ustu3h/mnt/commit/0cddab0f17f783a4977a5f1312132e3613a5fd52)), ([043f40e](https://github.com/k4ustu3h/mnt/commit/043f40e53049e0cab24cdb4e3231c23d934a16d)), ([e1ca6c3](https://github.com/k4ustu3h/mnt/commit/e1ca6c3c07b5b35ec55fe525ca0fe2b1c503435f))
- Centered `Searchbar`, `Scallop`, and `Weather` horizontally in `Widgets` ([@k4ustu3h](https://github.com/k4ustu3h)) ([8c4f0cf](https://github.com/k4ustu3h/mnt/commit/8c4f0cf073da8438ca72c3e1b5456933a45ffc7c))
- Moved the `m3e-select` dev-mode initial update flush from `SearchOptions` to an app-level `flushOnConnectDev` utility invoked in `App.jsx` ([@k4ustu3h](https://github.com/k4ustu3h)) ([d9f280c](https://github.com/k4ustu3h/mnt/commit/d9f280cb6a13c48ff2d55142129750e11a51f15e))

### Fixed

- Fixed Lorem Picsum photographer attribution not displaying by fetching `picsum-id` / seed metadata (and backfilling cached random wallpapers), dispatching `wallpaper-data-updated` events in `storageManager.js`, and scoping the `View more info` tooltip to NASA APOD in `WallpaperInfo` ([@k4ustu3h](https://github.com/k4ustu3h)) ([8f231c3](https://github.com/k4ustu3h/mnt/commit/8f231c39ecce7e795ba96b893c5d59d52dd799cd))
- Fixed `m3e-select` class-field-shadowing error and normalized selected provider matching in `SearchOptions` ([@k4ustu3h](https://github.com/k4ustu3h)) ([8db6bf3](https://github.com/k4ustu3h/mnt/commit/8db6bf3cd9bf209f8bd884cf6e7f8ab05431f177))
- Fixed dark mode styling on overlays by portaling `M3eTheme` into `document.body` in `ThemeWrapper`, centralizing `activeTheme` resolution in `ThemeContext`, and moving `#root` theme styles in `index.css` ([@k4ustu3h](https://github.com/k4ustu3h)) ([bfec1a8](https://github.com/k4ustu3h/mnt/commit/bfec1a8255941acd1725383768f4034ae21c367f))

### Other

- Docs: Updated `README.md` to fix badge spacing/outlines, trim whitespace around the GitHub badge, and document the Searchbar feature ([@k4ustu3h](https://github.com/k4ustu3h)) ([d2bb9c1](https://github.com/k4ustu3h/mnt/commit/d2bb9c1ea6fde49236e287be28ac67c6f556fbec)), ([ec2507d](https://github.com/k4ustu3h/mnt/commit/ec2507de232a276a48651c4c2f361a0859abc3e8)), ([e76ea07](https://github.com/k4ustu3h/mnt/commit/e76ea07b8b3dfbd8b1c8f3dc4c529bfafc0dbdfd))
- CI/Docs: Added `nightly_notes.py` to `.github/workflows/build_nightly.yml` with commit-type grouping and merged dependency update lines ([@k4ustu3h](https://github.com/k4ustu3h)) ([98e9433](https://github.com/k4ustu3h/mnt/commit/98e9433d7f775f2b491f4eb5793652f9664f4de2)), ([dfce3e4](https://github.com/k4ustu3h/mnt/commit/dfce3e43a24c271d9d416a86235358e385481e8c)), ([c0a309e](https://github.com/k4ustu3h/mnt/commit/c0a309e5d8f3422590def6f0f13f2929b36e2169)), ([1e555ce](https://github.com/k4ustu3h/mnt/commit/1e555cea17656da2252b337e0bc899a9a83611c3))
- Updated dependencies ([@k4ustu3h](https://github.com/k4ustu3h)) ([122917b](https://github.com/k4ustu3h/mnt/commit/122917b3273b7e41f55796865e73b318152c2509)), ([859e3fa](https://github.com/k4ustu3h/mnt/commit/859e3fa6c26e38db552900f02ae8e09bdfaef100)), ([d215162](https://github.com/k4ustu3h/mnt/commit/d215162682c0149bc1ba67df01fcb04a849959c3)), ([2ea2081](https://github.com/k4ustu3h/mnt/commit/2ea2081a679932bc6c8a4bdf76e0fc9b8e640bc4))

## [v1.2.0](https://github.com/k4ustu3h/mnt/compare/v1.1.1...v1.2.0) - October 23, 2026

### Added

- Added an `Include Videos` toggle for NASA APOD wallpapers and video wallpaper playback support in `Wallpaper` ([@k4ustu3h](https://github.com/k4ustu3h)) ([436fa11](https://github.com/k4ustu3h/mnt/commit/436fa1192eff1cf3c0ed10eeced27ab3f678d391))
- Added theme extraction status (`Extracting Material theme...`) with an indeterminate progress bar and disabled cancel button on the loading screen ([@k4ustu3h](https://github.com/k4ustu3h)) ([9a57789](https://github.com/k4ustu3h/mnt/commit/9a57789c80a28028ea844d32a1a6384a39f62fba))
- Created `storageManager.js` to centralize wallpaper local storage reads and writes ([@k4ustu3h](https://github.com/k4ustu3h)) ([b33216e](https://github.com/k4ustu3h/mnt/commit/b33216e6f1b0e083c015f5bfff65e6bf56fe0b37))

### Changed

- Migrated NASA APOD fetching from `api.nasa.gov` to the new NASA WordPress API (`science.nasa.gov`), updating `host_permissions` in `manifest.json` and adding scroll overflow to the explanation card ([@k4ustu3h](https://github.com/k4ustu3h)) ([a858138](https://github.com/k4ustu3h/mnt/commit/a858138ef3642d0d8bb2323444f972e00b3ddc67))
- Standardized wallpaper metadata storage across APOD, Lorem Picsum, and custom uploads so `useWallpaperInfo` reads uniformly from saved info ([@k4ustu3h](https://github.com/k4ustu3h)) ([0fc54dd](https://github.com/k4ustu3h/mnt/commit/0fc54dd41901f432f6e8c6bcdc929b0d63c98f2e))
- Renamed `NotebookLM` to `Gemini Notebook` in Google Apps ([@k4ustu3h](https://github.com/k4ustu3h)) ([d0a0e39](https://github.com/k4ustu3h/mnt/commit/d0a0e3945c7315c13a8232ee5cb4d92ef709178d))

### Improved

- Enabled React Compiler (`babel-plugin-react-compiler`) and removed manual `useMemo` memoization from context providers ([@k4ustu3h](https://github.com/k4ustu3h)) ([c505997](https://github.com/k4ustu3h/mnt/commit/c50599759191dfb4e23abf54fbb19c36939f88e6)), ([856bf92](https://github.com/k4ustu3h/mnt/commit/856bf929de1f327e48ddf66d40f67ad182dfe4c5))
- Switched `@icons-pack/react-simple-icons` imports to direct per-icon default imports for smaller bundle chunks ([@k4ustu3h](https://github.com/k4ustu3h)) ([00b0652](https://github.com/k4ustu3h/mnt/commit/00b06522d249c9f1ddfa1931de6cb0aea7bdb3a4))
- Removed hard page reloads when switching wallpaper sources, updating wallpapers and themes reactively ([@k4ustu3h](https://github.com/k4ustu3h)) ([1ff785a](https://github.com/k4ustu3h/mnt/commit/1ff785a8f73acc8d52f9a80d528135891daf0ceb))
- Updated `monet.js` to extract theme colors from video wallpapers and provide clearer error messages ([@k4ustu3h](https://github.com/k4ustu3h)) ([5d23f41](https://github.com/k4ustu3h/mnt/commit/5d23f4197e337bb98abeb0675d010dcc017d2449)), ([dcc0a84](https://github.com/k4ustu3h/mnt/commit/dcc0a840dde1a587f659e08bcf475172a68d38df))
- Refactored `getWallpaperUrl.js` into modular helpers, added image load cleanup in `LoadingScreen.jsx`, and tightened button spacing in `About.jsx` ([@k4ustu3h](https://github.com/k4ustu3h)) ([e31a0b3](https://github.com/k4ustu3h/mnt/commit/e31a0b32a09812f4931e27a617be2239bcbbe24f)), ([397f025](https://github.com/k4ustu3h/mnt/commit/397f0257834abfb46187085f70ccd231c600463f)), ([8cda420](https://github.com/k4ustu3h/mnt/commit/8cda4201ca4c3dceb2d76579329d33a125b5ae94))

### Fixed

- Fixed video caching, MIME type detection from source URLs (`.mp4`/`.webm`), and theme color generation for video wallpapers ([@k4ustu3h](https://github.com/k4ustu3h)) ([08b613e](https://github.com/k4ustu3h/mnt/commit/08b613e3c6f84fcb14571cb46b52d9aa4e957cd8)), ([f666f45](https://github.com/k4ustu3h/mnt/commit/f666f45b6312420376c0bb10ef431d6beefbb05a))
- Fixed wallpaper loading stopping abruptly by clearing the request timeout as soon as stream headers arrive ([@k4ustu3h](https://github.com/k4ustu3h)) ([2b21083](https://github.com/k4ustu3h/mnt/commit/2b21083b933718c6a296dbe3b4f516051e0f59ac))
- Fixed custom local wallpaper caching by using a valid URL cache key (`https://mnt.local/custom-wallpaper`) ([@k4ustu3h](https://github.com/k4ustu3h)) ([04ddd8c](https://github.com/k4ustu3h/mnt/commit/04ddd8cee340753fe2fb5f7769174a1b594a0c1e))
- Fixed `WallpaperInfo` split button appearance with `outlined` variants and `WidgetSwitch` label typography (`label` variant) ([@k4ustu3h](https://github.com/k4ustu3h)) ([da92be6](https://github.com/k4ustu3h/mnt/commit/da92be6e1e3f2279d142da763f13f923f1a3c935)), ([5a7e8e0](https://github.com/k4ustu3h/mnt/commit/5a7e8e0cf832e3dd5ca66b7ff68f02d552c7f3b3))

### Other

- Cleaned up redundant and dead code across components and wallpaper utilities ([@k4ustu3h](https://github.com/k4ustu3h)) ([e5718c6](https://github.com/k4ustu3h/mnt/commit/e5718c646eea7390897c02247c2655fd6ed54046))
- Updated dependencies ([@k4ustu3h](https://github.com/k4ustu3h)) ([119063c](https://github.com/k4ustu3h/mnt/commit/119063c8d359922cca09999622cf69afb3b1fb51)), ([e8f1eb1](https://github.com/k4ustu3h/mnt/commit/e8f1eb1c455fe2c75db808e8127691f4e8c55b00)), ([fb7ca3b](https://github.com/k4ustu3h/mnt/commit/fb7ca3b8fd07a4691f4e2e16b06bfb93bfe0c2d2)), ([9fcfffa](https://github.com/k4ustu3h/mnt/commit/9fcfffaa6fe304a9ecb11bc7411c144c6f062e18)), ([24f0654](https://github.com/k4ustu3h/mnt/commit/24f0654fb2da01857a9390c67dda4a243ff35d60)), ([2363b9e](https://github.com/k4ustu3h/mnt/commit/2363b9ed1d876443b73041b560b3244f1131882c))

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
