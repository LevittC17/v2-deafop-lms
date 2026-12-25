# DEAFOP Shule — Version 2 (`v2-deafop-lms`)

**The Visual-First Modern Learning Hub** for [Deaf Outreach Program (DEAFOP Kenya)](https://deafopkenya.org/) — a fast, daylight-studio redesign of [shule.deafopkenya.org](https://shule.deafopkenya.org/).

Built as **Version 2** alongside Version 1 (`deafop-immersive`, *"The Cinematic Learning World"*) so DEAFOP can compare a scroll-driven storytelling experience against a task-first, low-bandwidth learning hub designed for Kenyan learners on mobile data.

## Key Features

- **Daylight Studio Design System**: Bright Warm Paper (`#F7F8F5`) + crisp White (`#FFFFFF`) bento cards with DEAFOP Cobalt (`#1F5FA8`), Growth Leaf (`#2F7D4A`), and Warm Amber (`#E59A38`), set in `Plus Jakarta Sans` and `DM Sans` for high-contrast readability.
- **Zero-Friction Split Hero**: Instant pathway quick-picks and a user-controlled Orientation Video card (verified YouTube orientation `MGGGcwrP0a4`, never autoplaying, with KSL, Captions, and Transcript badges).
- **Inline Bento Catalogue**: Live search and pathway filtering across DEAFOP's verified pathways, courses, entrepreneurship learning units, and additional Shule library collections.
- **"How Learning Works Inside Shule" Interactive Preview**: A compact, non-gated preview of the Deaf-first classroom (toggleable KSL sign-language PiP window, live captions, clickable transcript, and supportive 4-step journey from self-check to certificate & CV builder).
- **Accessible Dialogs & Honest Boundaries**: Course Detail modal, Sign-in / Create Learner Profile preview modal, verified partner recognition, and full keyboard/reduced-motion support.

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Bun** for package management and scripts
- **Playwright CLI** for desktop & mobile visual QA
- **Render** for static site deployment (`dist/`)

## Local Development

```bash
bun install
bun run dev
```

## Verification

```bash
bun run build
bun run lint
```

## Project Documentation

All architecture, design tokens, UI rules, build phases, and progress tracking live in [`context/`](./context/):

- [`context/project-overview.md`](./context/project-overview.md)
- [`context/architecture.md`](./context/architecture.md)
- [`context/build-plan.md`](./context/build-plan.md)
- [`context/code-standards.md`](./context/code-standards.md)
- [`context/library-docs.md`](./context/library-docs.md)
- [`context/ui-rules.md`](./context/ui-rules.md)
- [`context/ui-tokens.md`](./context/ui-tokens.md)
- [`context/ui-registry.md`](./context/ui-registry.md)
- [`context/progress-tracker.md`](./context/progress-tracker.md)
