# AGENTS.md

Three projects in this repo:
1. **app/** - Tauri desktop app (React + TypeScript + Vite + Tailwind 4.x, Windows-only)
2. **holdem_website/** - Next.js marketing site (Next.js 15 + React 19 + Tailwind 4.x)
3. **thumb-rs** - Git submodule, reference only; `app/` uses its own port in `src-tauri/src/thumbnail.rs`

## Commands

```bash
cd app && npm install
npm run build         # TS check + Vite build
npm run tauri build   # production build
# Do not run npm run dev — the user handles that.

cd holdem_website && npm install
npm run dev           # dev server (:3000)
npm run build / npm run start / npm run lint
npx prettier --write .  # formatting (single quotes, no semicolons, width 80)

cd app/src-tauri
cargo build
cargo test <name>              # single test
cargo clippy -- -D warnings    # run before committing
```

## Conventions

- Files: kebab-case. Components: PascalCase. Functions/variables: camelCase.
- Imports: `@/*` alias for `./src/*`; merge classes with `cn()` (`clsx` + `tailwind-merge`).
- Prefer `interface` for shapes, `type` for unions. Radix UI primitives for accessible components.
- Rust: explicit signatures, `thiserror` + `Result<T, Error>`, `AsRef<Path>` for path args.
- Tauri: add `#[tauri::command]` in `src-tauri/src/lib.rs`, call via `invoke()` from the frontend.

## Structure

```
app/src/{components,hooks,lib,pages,types.ts}
app/src-tauri/src/            # Rust backend (lib.rs, thumbnail.rs)
holdem_website/{app,components,hooks}
```

## Notes

- Do not push unless explicitly asked to.
- Desktop app is Windows-only (Tauri 2.x).
- Website is Store-first: the Microsoft Store version ($4.99 one-time with a 7-day free trial, private `holdem-pro` repo) gets new features; this repo's open-source version gets bug fixes only. In site and doc copy, call it "the open-source version" and don't name its version number. Use `GetHoldem` (`app/components/get-holdem.tsx`) for calls to action, keep prices and versions in `lib/constants.ts`, and never call the Store version open source. Feature claims come from `holdem-store-launch/content/facts.md`; prices and versions from `holdem-store-launch/STATUS.md`.
- Both projects use Tailwind 4.x with CSS-based config (no `tailwind.config.js`): `app/` via `@tailwindcss/vite` with theme tokens in `src/global.css` and animations from `tw-animate-css`; `holdem_website/` via PostCSS, light theme tokens in `app/globals.css`.

## Website: crawler counts and IndexNow

- `holdem_website/middleware.ts` counts visits from AI crawlers (the names in `lib/crawlers.ts`) as `ai_crawler_visit` events in PostHog, with the crawler and the page. It runs only for requests whose User-Agent names a crawler, and never for `update.json`. It sends nothing unless `POSTHOG_KEY` is set in Vercel > Settings > Environment Variables. A new crawler name goes in both `lib/crawlers.ts` and the matcher in `middleware.ts`, which Next.js needs as plain text.
- `.github/workflows/indexnow.yml` runs `holdem_website/scripts/indexnow.mjs` after each production deploy. It sends the page addresses from the live sitemap to `api.indexnow.org`. The key is the name and content of a text file in `holdem_website/public/`. It is public by design. To change it, rename that file, put the new key inside it, and set the same key in the script.

## This repo and the Store version

Since 2026-11-16 this open-source version gets bug fixes only. New features go to the Microsoft Store version, which is built from the private repo `iamzubin/holdem-pro` and sells for $4.99 with a 7-day free trial (https://apps.microsoft.com/detail/9NPKBTJ0SZ05). Don't add features here unless the user asks for that change in this repo. Store links carry a `cid` parameter (`?cid=github`, `?cid=website`, `?cid=app`) so Partner Center shows where each click came from.

## Releasing

Releases build on Zubin's PC through GitHub Actions (`.github/workflows/release.yml`); CI on pull requests stays on GitHub's runners.

1. Bump the version in `app/package.json`, `app/package-lock.json`, `app/src-tauri/tauri.conf.json`, `app/src-tauri/Cargo.toml` and `Cargo.lock`, and move `## [Unreleased]` in `CHANGELOG.md` to `## [x.y.z] - date`. Merge that to `master`.
2. On the PC, run `powershell -ExecutionPolicy Bypass -File scripts/release-runner.ps1` for a dry run. It starts a one-job runner, builds `master`, and checks the installer's signature against the public key in `tauri.conf.json`. It publishes nothing.
3. Run it again with `-Publish`. That tags `x.y.z` (no `v`) and creates the release "Holdem x.y.z" with the changelog section as notes, the installer, `holdem.exe`, `latest.json` and `update.json`.
4. Copy the release's `update.json` to `holdem_website/public/update.json` and update the download links (README, `holdem_website/lib/constants.ts`, `public/llms.txt`) in a pull request. Installed copies check the website's `update.json` first, so they see the update once that merges and the site deploys.

The workflow uses the repo secrets `TAURI_SIGNING_PRIVATE_KEY`, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` and `POSTHOG_KEY` (the app reads it at compile time; without it analytics stays off). Don't add a runner that stays online: the repo is public, and a pull request can add a workflow that targets it.

## Keep docs current

Before a task hands back, it updates the docs its change affects, in the same branch or PR as the code:

- `CHANGELOG.md`: user-facing changes go under `## [Unreleased]`.
- `README.md`: features, version numbers, download links and pricing.
- `holdem_website/`: the pages and `public/llms.txt` when a feature, version or price claim changes.
- This file: commands, structure, conventions or the release process.
- `C:\Users\Zubin\Desktop\holdem-store-launch\STATUS.md` (outside the repo, on Zubin's PC): when a release ships, a price changes, or a decision about the two versions changes.

In your final reply, list the docs you updated, or say that none needed changes.
