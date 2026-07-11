# AGENTS.md

## Project Overview

An opinionated tsconfig.json generator for mizdra's personal use (React + Vite SPA). Deployed to GitHub Pages (https://mizdra.github.io/tsconfig-generator/). As stated in the README, proposals to add or change options are rejected.

## Commands

```bash
vp run build
vp run dev # Start the dev server
vp run gen # Code generation (CSS Modules type definitions)
vp run check # Format, lint, and type-check (runs gen first)
vp run check --fix
vp test
vp test [<file...>]
vp lint [<file...>]
vp lint [<file...>] --fix
vp fmt [<file...>] --check
vp fmt [<file...>] --write
```

There are no tests. CI (`.github/workflows/ci.yml`) only runs check and build.

This project uses [Vite+](https://viteplus.dev/) (the `vp` CLI), which unifies Vite, Rolldown, Vitest, tsdown, Oxlint, and Oxfmt. Tool settings live in the `fmt`/`lint` blocks of `vite.config.ts`.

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
