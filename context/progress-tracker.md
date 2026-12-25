# Progress Tracker — `v2-deafop-lms`

Last updated: 2026-12-25

## Overall Status

**Current Phase**: Phase 5 — Playwright Visual QA Complete (0px overflow desktop & mobile, 0 console errors); ready to push and deploy to Render.

## Phase Checklist

- [x] **Phase 0a — Project Context & Agent Docs**
  - Created `context/project-overview.md`, `context/architecture.md`, `context/build-plan.md`, `context/code-standards.md`, `context/library-docs.md`, `context/ui-rules.md`, `context/ui-tokens.md`, `context/ui-registry.md`, `context/progress-tracker.md`, `AGENTS.md`, and `README.md`.
- [x] **Phase 0b — Verified Assets, Fonts, Tokens & Catalogue Data**
  - Copied DEAFOP logo, 11 partner marks, and 5 WebP scenes from `../deafop-immersive/public/assets/`.
  - Configured `index.html`, `src/styles/tokens.css`, `src/styles/global.css`, `src/data/catalog.ts`, and cleaned Vite starter files.
  - Verified build + lint and committed on `main`.
- [x] **Phase 1 — App Shell, Navigation & Split Hero**
  - Implemented `SiteHeader.tsx` and `HeroSection.tsx` (with click-to-play Orientation Video card and instant pathway quick-picks).
  - Verified build + lint and committed on `main`.
- [x] **Phase 2 — Visual-First Bento Catalogue & Additional Library**
  - Implemented `CatalogueSection.tsx` and `CourseCard.tsx` with inline search, pathway filter tabs, and Shule library strip.
  - Verified build + lint and committed on `main`.
- [x] **Phase 3 — "How Learning Works Inside Shule" Interactive Preview**
  - Implemented `src/data/shulePreview.ts` and `InsideShulePreview.tsx` (toggleable KSL PiP, captions, clickable transcript, 4-step journey).
  - Verified build + lint and committed on `main`.
- [x] **Phase 4 — Course Detail, Auth Preview, Partners & Footer**
  - Implemented `Dialog.tsx`, `CourseDetailDialog.tsx`, `AuthDialog.tsx`, `PartnerRecognition.tsx`, `SiteFooter.tsx`, and full `App.tsx` wiring.
  - Verified build + lint and committed on `main`.
- [x] **Phase 5 — Playwright Visual QA, Polish, Push & Render Deploy**
  - Inspected desktop (`1440×900`) and mobile (`390×844`) via Playwright CLI; fixed mobile classroom viewport overflow, eager-loaded partner marks, tightened search placeholder, and refined Course Detail photo framing.
  - Verified 0px horizontal overflow, 0 broken images, and 0 console errors across desktop and mobile.
  - Updated `ui-registry.md` and `progress-tracker.md`; ready for single wholesome push and Render deploy.

## Decisions Log

- **2026-12-25**: Version 2 positioned as *"The Visual-First Modern Learning Hub"* (Daylight Studio palette, `Plus Jakarta Sans` + `DM Sans`, task-first inline catalogue) to contrast cleanly with Version 1 (`deafop-immersive`).
- **2026-12-25**: Keep scope apples-to-apples with V1 (landing + inline catalogue + course detail + auth/profile preview + compact non-gated *"How learning works inside Shule"* showcase).
- **2026-12-25**: Work directly on `main` (no feature branches), commit per feature with <= 4-sentence messages and no AI signatures, QA with Playwright CLI, then push once and deploy to Render.
