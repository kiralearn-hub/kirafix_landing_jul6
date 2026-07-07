# PRD — Vercel Build Stability

## Original problem statement
The project is connected to GitHub and Vercel, but the Vercel deployment fails during `npm run build`. Ensure the project builds successfully on Node.js 20 LTS, verify `npm run build` succeeds from `/frontend`, and commit fixes so Vercel redeploys automatically. Do not change the UI or functionality of the landing page.

## Architecture
- Frontend (deployed to Vercel): `/frontend` — Create React App 5 + CRACO 7 + Tailwind, React 19.
- Backend: `/backend` — FastAPI (not part of Vercel deployment).
- Vercel root directory: `/frontend`, install `npm install`, build `npm run build`, output `build/`.

## What's been implemented (2026-01-07)
- Moved build-time deps into `dependencies` in `/app/frontend/package.json`:
  `@craco/craco`, `react-scripts`, `postcss`, `tailwindcss`, `autoprefixer`,
  `dotenv`, `@babel/plugin-proposal-private-property-in-object`.
  → Required because Vercel may skip `devDependencies` when `NODE_ENV=production`.
- Added npm `overrides` block to resolve the ajv v6/v8 conflict caused by
  npm's flat hoisting (root-cause of the original Vercel build failure):
  - Global `ajv@^8.17.1` override plus scoped overrides for
    `@pmmmwh/react-refresh-webpack-plugin`, `terser-webpack-plugin`,
    `css-minimizer-webpack-plugin`, `mini-css-extract-plugin` (all need ajv@8).
  - Scoped override for `fork-ts-checker-webpack-plugin` and `babel-loader`
    pinning `ajv@^6.12.6` + `ajv-keywords@^3.5.2` + `schema-utils@^2.7.1`
    (they still use ajv v6 API).
- Pinned Node 20 LTS via `engines.node = "20.x"` and `frontend/.nvmrc = 20`.
- Disabled the CRA build-time ESLint plugin (`DISABLE_ESLINT_PLUGIN=true`
  in both `frontend/.env` and the `build` script) because ESLint 9 is
  incompatible with the ESLint 8 API used by CRA5's `eslint-webpack-plugin`.
- Committed `frontend/package-lock.json` for deterministic npm installs
  (yarn.lock is not tracked, so Vercel unambiguously uses npm).
- Removed dev-only `@emergentbase/visual-edits` from installed deps
  (already handled gracefully by `craco.config.js` at runtime).

## Verified
- `npm run build` from `/app/frontend` on Node v20.20.2 → "Compiled successfully",
  bundle: 98.49 kB JS + 8.8 kB CSS (identical to the previous yarn build).
- `yarn build` still succeeds locally (Emergent env).
- Preview dev server renders the landing page unchanged.

## Commit
- `c4a6da5` on `main`: "fix(frontend): make Vercel npm build succeed on Node 20 LTS"

## Next / follow-ups
- User to push `main` to GitHub via the "Save to Github" button in the
  Emergent chat input → Vercel will auto-redeploy the latest commit.
- Vercel project settings to verify:
  - Root Directory: `frontend`
  - Framework Preset: Create React App (or Other)
  - Install Command: `npm install --legacy-peer-deps` (recommended due to
    React 19 + older peer ranges) OR leave default `npm install`
  - Build Command: `npm run build`
  - Output Directory: `build`
  - Node.js Version: 20.x (auto-detected from `engines`/`.nvmrc`)
