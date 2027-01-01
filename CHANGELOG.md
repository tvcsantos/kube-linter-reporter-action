# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!-- Next Version Placeholder -->

## [4.0.0](https://github.com/tvcsantos/kube-linter-reporter-action/compare/v3.0.0...v4.0.0) - 2027-01-01

### 📝 Documentation

- Adapt banner to kubelinter
  ([a71ac63](https://github.com/tvcsantos/kube-linter-reporter-action/commit/a71ac630b65e001051bdac4c0f91cbde22fcdfcc))
- Fix lint errors reported by super-linter
  ([f707801](https://github.com/tvcsantos/kube-linter-reporter-action/commit/f707801058f9e222f04315cd0eda28a11a6a6a2c))
- Make banner tagline cover all report modes
  ([6fad809](https://github.com/tvcsantos/kube-linter-reporter-action/commit/6fad809449a4d1cf4e893cc5e57fb7121cadba68))
- Move inputs and outputs to the readme
  ([644010c](https://github.com/tvcsantos/kube-linter-reporter-action/commit/644010c650f62f0fb2e7769ff8f3d8b966c1a9aa))

### 🤖 Build

- Update to node 24 and sync with tool-reporter-action-template
  ([01731a1](https://github.com/tvcsantos/kube-linter-reporter-action/commit/01731a1d598556f077d4df5685a45a7d7eb56225))

### 📦 Chores

- Update cached licenses
  ([dfbf6ed](https://github.com/tvcsantos/kube-linter-reporter-action/commit/dfbf6ed6fdf973f70eda7c63882fe80d540dab15))
  (licenses)

## [3.0.0] - 2023-03-02

### Changed

- Update to Node 20
- Update to latest `tool-reporter-action-template`

## [2.5.1] - 2024-01-31

### Fixed

- Fix clashing constructor variables initializations

## [2.5.0] - 2024-01-31

### Added

- Add `comment-pr-on-success` input to control when to comment on PRs

### Fixed

- Fix wrong condition for failed exit

## [2.4.0] - 2023-09-16

### Changed

- Improve `package.json`
- Improve `tsconfig.json`
- Bump `@typescript-eslint/eslint-plugin` from 6.6.0 to 6.7.0
- Bump `eslint` from 8.48.0 to 8.49.0
- Bump `@typescript-eslint/parser` from 6.6.0 to 6.7.0
- Bump `@actions/core` from 1.10.0 to 1.10.1
- Bump `jest` from 29.6.3 to 29.7.0
- Bump `@types/node` from 20.5.9 to 20.6.2

## [2.3.0] - 2023-09-09

### Changed

- Bump `actions/checkout` from 3 to 4
- Bump `@vercel/ncc` from 0.36.1 to 0.38.0
- Update to latest `tool-reporter-action-template`

## [2.2.0] - 2023-09-05

### Changed

- Update to latest `tool-reporter-action-template`

## [2.1.1] - 2023-08-30

### Fixed

- Fix input name

## [2.1.0] - 2023-07-03

### Changed

- Update dependencies

## [2.0.0] - 2023-07-03

### Added

- Add support for multi mode report
- Add support for failing the action if errors are found on the report

## [1.0.0] - 2023-06-22

### Added

- Implement `kube-linter-reporter-action` GitHub action

[3.0.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.5.1...v3.0.0
[2.5.1]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.5.0...v2.5.1
[2.5.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.4.0...v2.5.0
[2.4.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.3.0...v2.4.0
[2.3.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.2.0...v2.3.0
[2.2.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.1.1...v2.2.0
[2.1.1]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.1.0...v2.1.1
[2.1.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v2.0.0...v2.1.0
[2.0.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/compare/v1.0.0...v2.0.0
[1.0.0]:
  https://github.com/tvcsantos/kube-linter-reporter-action/releases/tag/v1.0.0
