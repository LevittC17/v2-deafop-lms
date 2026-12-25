# Code Standards — `v2-deafop-lms`

## TypeScript & React

- Keep strict TypeScript compiler checks enabled (`tsc -b`).
- Define explicit types for pathways, courses, accessibility formats, preview steps, and component props.
- Avoid `any`, unsafe type casts, duplicated content literals, and non-null assertions unless backed by a documented invariant.
- Build small, focused React components around clear user-visible responsibilities. Keep state close to the component that owns it.
- Use stable keys, controlled inputs, and pure render functions (no side effects during render).
- Prefer semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<button>`, `<a>`) before adding ARIA attributes.

## Naming & File Organization

- **PascalCase** for React components and component files (`HeroSection.tsx`, `CourseCard.tsx`).
- **camelCase** for functions, hooks, and variables (`handleFilterChange`, `activePathway`).
- **kebab-case** for CSS class names, route/anchor slugs, and static asset filenames (`course-card`, `campus-arrival-poster.webp`).
- Name booleans positively (`isOpen`, `showCaptions`, `hasTranscript`) and event handlers by user action (`handleSubmit`, `handleSelectCourse`).
- Keep user-facing catalog/preview content in `src/data/` rather than hardcoded inside large JSX blocks.

## Accessibility & Media

- Every interactive control must be keyboard-operable with a clearly visible focus ring (`:focus-visible`).
- Label every form input explicitly; explain required fields and validation states in readable text.
- Never autoplay video or audio. Keep the Orientation Video user-controlled (click-to-play facade or native iframe controls).
- Place KSL, Captions, and Transcript indicators directly beside associated media/cards.
- Never use color or motion as the sole way to communicate state or pathway identity; always pair with text labels and icons.
- Give decorative images `alt=""`; give meaningful photography concise, accurate `alt` text.
- Honor `prefers-reduced-motion: reduce`.

## Dependencies & Safety

- Prefer the minimal existing stack (React, TypeScript, Vite, vanilla CSS). Record any new package and its reason in `context/library-docs.md` before or immediately when adding it.
- Never commit build output (`dist/`), `.env` files, secrets, API keys, or real learner personal data.
- Keep auth, analytics, and backend APIs honestly disconnected until backend requirements and consent are agreed.

## Git & Verification

- Work directly on `main` (no feature branches).
- Keep commit messages concise (**maximum 4 sentences**) and include **no AI signature**.
- Before every commit, run `bun run build` and `bun run lint` and resolve all errors.
- Before pushing, run Playwright CLI visual inspection on desktop and mobile viewports and fix any broken layouts or contrast issues.
