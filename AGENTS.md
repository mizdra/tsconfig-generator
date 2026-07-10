# AGENTS.md

## Project Overview

An opinionated tsconfig.json generator for mizdra's personal use (React + Vite SPA). Deployed to GitHub Pages (https://mizdra.github.io/tsconfig-generator/). As stated in the README, proposals to add or change options are rejected.

## Commands

```bash
pnpm run build
pnpm run dev # Start the dev server
pnpm run gen # Code generation (CSS Modules type definitions)
pnpm run test
pnpm run test [<file...>]
pnpm run lint
pnpm run lint:tsc
pnpm run lint:oxfmt [<file...>]
pnpm run lint:oxlint [<file...>]
pnpm run lint-fix
pnpm run lint-fix:oxfmt [<file...>]
pnpm run lint-fix:oxlint [<file...>]
```

There are no tests. CI (`.github/workflows/ci.yml`) only runs lint and build.

## Architecture

- `src/preference.ts` is the core logic, independent of the UI. It provides:
  - `TSConfigPreference`: the type describing the project type (`frontend-for-webapp` / `backend-for-webapp` / `npm-package`) and the Type Checking options
  - `generateTSConfig()`: generates tsconfig.json from a preference via string concatenation. The first line of the output embeds a shareable URL as a comment
  - `encodePreferenceToURL()` / `decodePreferenceFromURL()`: persist the preference in URL query parameters (only options that differ from the defaults are included)
- `src/App.tsx` holds the state (`preference`) and passes it to `TSConfigEditor` (the form) and `TSConfigGenerator` (the generated output view). Code highlighting uses shiki
- Adding a new option requires updating all of: `TSConfigPreference` / `defaultPreference` / `typeCheckOptions` / `generateTSConfig()` / `TSConfigEditor.tsx`

## Development Flow

- Write PR descriptions and commit messages in English
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
  - `<type>` is one of: feat, fix, docs, refactor, test, chore, deps
  - Example: `feat: implement some feature`
- Assign appropriate labels when creating a PR
  - `Type: Breaking Change`: Breaking changes
  - `Type: Bug`: Bug fixes
  - `Type: Documentation`: Documentation changes
  - `Type: Feature`: New features
  - `Type: Refactoring`: Refactoring
  - `Type: Testing`: Test additions/modifications
  - `Type: Maintenance`: Repository maintenance
  - `Type: CI`: CI/CD changes
  - `Type: Security`: Security-related changes
  - `Type: Dependencies`: Dependency updates
