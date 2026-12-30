# Changelog

## [Unreleased]

### Changed

- Synchronize Three Axes 1.8.0 from `f13b1b2ebe107fb3632934e906b0bef0718e3b87` (three-axes-framework-v1.8.0); preserve the codex host adapter. Setup is now optional and never blocks work, the nearest project profile applies, and new project profiles stay out of commits.

### Fixed

- Match both workspace path spellings and resolved realpaths in outside-workspace shell checks, covering macOS /var aliases.

- Generate literal PowerShell onboarding commands on Windows, preserve POSIX commands elsewhere, and use the running Node executable. Cover quoted installation/profile paths and test native onboarding on Linux, Windows and macOS.

### Changed

- Add hourly published-release synchronization through reviewed PRs, explicit CI dispatch, immutable source bindings and refusal of incompatible host changes.
- Synchronize Three Axes 1.7.3 from `b73c4c495ac87454c6544a11f34f152f151ea6b5` (three-axes-framework-v1.7.3); preserve the codex host adapter.

### Changed

- Rename the visual family to Lux Visual Systems - Lux Swiss, Lux Visual Systems - Tri-Swiss, and Lux Visual Systems - Image Direction. Update active identifiers, installation paths and references; retain prior releases and licenses.
