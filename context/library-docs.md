# Library Documentation — `v2-deafop-lms`

This repository intentionally keeps its dependency surface minimal for fast page loads and low-bandwidth Kenyan mobile networks.

## Runtime Dependencies

| Package | Version | Purpose | Notes |
| --- | --- | --- | --- |
| `react` | `^19.3.1` | UI component library | StrictMode enabled in `src/main.tsx`. |
| `react-dom` | `^19.3.1` | DOM renderer | Standard client entry via `createRoot`. |

## Dev & Tooling Dependencies

| Package | Version | Purpose | Notes |
| --- | --- | --- | --- |
| `vite` | `^8.4.5` | Dev server and production bundler | Builds static assets into `dist/`. |
| `@vitejs/plugin-react` | `^6.3.1` | React Fast Refresh and JSX transform | Configured in `vite.config.ts`. |
| `typescript` | `~6.0.3` | Static type checking | Verified via `tsc -b` in `bun run build`. |
| `eslint` + `typescript-eslint` | `^10.17.0` / `^8.76.0` | Linting and React hooks/refresh checks | Run via `bun run lint`. |

## External Resources (Fonts & Media)

- **Google Fonts** (`index.html`):
  - `Plus Jakarta Sans` (weights `600`, `700`, `800`) — geometric sans-serif display headings.
  - `DM Sans` (weights `400`, `500`, `600`, `700`) — clean body copy and UI controls.
  - Loaded with `display=swap` and `preconnect` for fast text rendering.
- **YouTube Embed** (Orientation Video card):
  - Verified video ID: `MGGGcwrP0a4`, start time `14` seconds (`https://www.youtube-nocookie.com/embed/MGGGcwrP0a4?start=14&rel=0`).
  - Rendered directly as a native YouTube player (no autoplay) so the KSL orientation presenter and YouTube play controls appear immediately on load.

## Visual QA Tooling

- **Playwright CLI** (used for desktop `1440×900` and mobile `390×844` visual verification):
  - If not yet installed in `devDependencies`, install `@playwright/cli` or use the workspace/system Playwright CLI with Chromium.
  - Sandbox environment variables when running Playwright CLI:
    - `XDG_CONFIG_HOME=/tmp/pw-config`
    - `XDG_CACHE_HOME=/tmp/pw-cache`
    - `PLAYWRIGHT_MCP_BROWSER=chromium`
    - `PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright-browsers`

## Adding New Dependencies

Only add a library when native browser APIs or CSS cannot solve the problem cleanly. Update this file whenever a dependency is added or removed.
