# AGENTS.md

## Layout

- The real app is in `ultreia-web/` (Vite 7 + React 19 + TypeScript SPA, react-router-dom). The root `package.json` is a legacy stub with a dummy `test` script — ignore it.
- **Run all npm commands from `ultreia-web/`.**

## Commands (run in `ultreia-web/`)

- `npm run dev` — Vite dev server
- `npm run test` / `npm run test:coverage` — vitest (jsdom, ~22 tests)
- `npm run lint:strict` / `npm run format` / `npm run type-check` — CI checks
- `npm run check-all` = lint:strict + format + type-check + test
- `npx tsc -b` — the ONLY real typecheck (see gotchas)

## Gotchas

- **`npm run type-check` is a no-op.** It runs `tsc --noEmit` against the solution-style root `tsconfig.json` (`files: []` + references), which does not check referenced projects. It exits 0 even with type errors present (verified). The real check is `tsc -b`, which runs inside `npm run build`.
- **`npm run build` currently fails**: `tsc -b` errors with TS6133 ("React declared but never read") on unused `import React` in `src/components/AboutUs.tsx:1` and `src/components/__tests__/MouseFollower.test.tsx:1` (JSX transform is automatic). CI never runs build/`tsc -b`, so CI stays green — don't rely on CI to catch type errors.
- CI (`.github/workflows/main.yml`) runs format, `lint:strict`, `type-check` (no-op), and `test:coverage` on Node 24. Local dev Node is 22.
- `@assets` is a Vite alias for `src/assets` (only defined in `vite.config.ts`). `tsconfig.app.json` has no matching `paths`, so `@assets` imports are never type-checked.

## Conventions

- i18n: locale files in `src/i18n/{en,es,gl,fr}/translation.json`. Component text always goes through `useTranslation()` — never hardcoded. Adding/changing a key requires updating all 4 files (fallback is `en`).
- Tests: colocated under `src/components/__tests__/` (plus `src/__tests__/App.test.tsx`). `react-i18next` is mocked with `vi.mock` in component tests; Router-dependent components are wrapped in `MemoryRouter`. jest-dom matchers come from `src/setupTests.ts`.
- Static assets: files served at absolute paths (e.g. `/ultreia-logo.png`) live in `public/`; imported assets live in `src/assets/img/`. Repo-root `photos/` is gitignored raw material (not used by the app).
- `src/components/LangugeSelector.tsx` is a persistent typo (missing "a") — don't "fix" the filename casually; tests reference it.
- Routes: `/` (Home) and `/about-us` (AboutUs) defined in `src/App.tsx`.
- PRs merge from `feature/*` branches into `main`; Renovate opens dependency-update PRs.
