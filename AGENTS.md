# AGENTS.md — Instructions for AI Agents

This repository (`v2-deafop-lms`) is **Version 2** of the DEAFOP Kenya Shule Learning Management System — **The Visual-First Modern Learning Hub**.

## 1. Required Context Reading Order

Before planning, editing code, or making architectural decisions, read the relevant files in `context/`:

1. `context/project-overview.md` — Product goals, audience, V1 vs. V2 positioning, verified source material, and strict honesty/accessibility boundaries.
2. `context/progress-tracker.md` — Current build phase, completed milestones, and decisions log.
3. `context/build-plan.md` — Phased implementation plan, Git workflow, Playwright QA process, and Render deployment plan.
4. `context/architecture.md` — Folder structure, state boundaries, performance rules, and deployment boundary.
5. `context/ui-rules.md` — Deaf-first accessibility rules, tone, daylight studio aesthetic, and donor trust guardrails.
6. `context/ui-tokens.md` — Exact color, typography, spacing, radius, and focus-ring CSS tokens.
7. `context/ui-registry.md` — Component inventory, responsibilities, and recorded visual patterns.
8. `context/code-standards.md` — TypeScript, React, naming, accessibility, and verification rules.
9. `context/library-docs.md` — Approved dependencies, fonts, YouTube facade pattern, and Playwright CLI environment settings.

If `memory.md` exists at the repository root, read it at session start to restore the latest handoff state.

## 2. How to Use Installed Skills (`.agents/skills/`)

This repository includes five workflow skills under `.agents/skills/`:

- **`architect`** (`.agents/skills/architect/SKILL.md`): Use before starting a major feature or redesign to align on language, surface key decisions one at a time, and confirm an implementation plan before writing code.
- **`imprint`** (`.agents/skills/imprint/SKILL.md`): Use after building UI components to extract visual patterns that matter for consistency and record them in `context/ui-registry.md`.
- **`review`** (`.agents/skills/review/SKILL.md`): Use after completing a feature or full build to verify it matches the plan, respects `context/architecture.md`, `context/ui-rules.md`, and `context/ui-tokens.md`, and is production-ready.
- **`recover`** (`.agents/skills/recover/SKILL.md`): Use when something breaks during implementation to diagnose the failure type (targeted fix, hard reset, or rethink) before acting.
- **`remember`** (`.agents/skills/remember/SKILL.md`): Use at the end of a session (`/remember save`) to capture essential state in `memory.md` (never storing secrets) and at the start of a new session (`/remember restore`) to pick up cleanly.

## 3. Non-Negotiable Working Rules

- **Git workflow**:
  - Work directly on `main`. Do **not** create separate branches for features.
  - Commit each completed feature/phase locally on `main` and update `context/progress-tracker.md` and `context/ui-registry.md`.
  - Keep every commit message to **at most 4 sentences**.
  - **Never** include AI signatures, `Co-Authored-By`, or agent attribution in commit messages.
  - Build and verify the whole site locally first, then do a single wholesome push when all features are implemented.
- **Verification**:
  - Run `bun run build` and `bun run lint` before every commit; fix all errors.
  - Use **Playwright CLI** to visually inspect desktop (`1440×900`) and mobile (`390×844`) views and fix any broken layout, contrast, or media framing issues.
- **Deployment**:
  - Deploy the built static site (`dist/`) to **Render** (connected via Antigravity Render MCP) after the wholesome push to GitHub.
- **Content & Accessibility Integrity**:
  - Never autoplay video or audio.
  - Never invent courses, partner marks, endorsements, or learner metrics.
  - Never store learner PII in `localStorage` or fake connected backend persistence.
