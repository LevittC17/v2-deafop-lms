# Frontend Architecture — `v2-deafop-lms`

## Stack & Baseline

- **Runtime / Package Manager**: Bun (`bun install`, `bun run dev`, `bun run build`, `bun run lint`)
- **Framework**: React 19 + TypeScript (strict) + Vite 8
- **Styling**: Modular CSS with semantic custom properties (`src/styles/tokens.css`, `src/styles/global.css`, and scoped component styles) — no heavy runtime CSS-in-JS or unnecessary UI framework bloat.
- **Performance Philosophy**: Zero WebGL, zero scroll-jacking, zero autoplay video. All photography uses optimized static WebP assets with explicit dimensions and lazy loading below the fold.

## Directory Structure

```text
public/
  assets/
    deafop-logo-transparent.png
    deafop-mark-transparent.png
    partners/                   # 11 verified DEAFOP partner logos
    world/                      # Photoreal WebP scenes reused for hero & course cards
src/
  components/
    SiteHeader.tsx              # Sticky daylight header, logo, nav, search trigger, auth CTA
    HeroSection.tsx             # Split hero: headline, pathway quick-picks, Orientation Video card
    CatalogueSection.tsx        # Inline search + pathway filter tabs + Bento course grid + Additional library strip
    CourseCard.tsx              # Photoreal thumbnail, video count, accessibility chips, detail trigger
    InsideShulePreview.tsx      # Interactive non-gated Deaf-first lesson frame (KSL PiP, captions, transcript, CV path)
    PartnerRecognition.tsx      # Verified funders & knowledge partners grid
    SiteFooter.tsx              # DEAFOP links, Shule collections, copyright
    Dialog.tsx                  # Accessible modal primitive (Escape, backdrop click, focus return)
    CourseDetailDialog.tsx      # Course/Pathway detail view with topics, accessibility note, next step
    AuthDialog.tsx              # Sign-in / Create learner profile preview modal
  data/
    catalog.ts                  # Typed pathways, courses, additionalLibraryItems, partners, orientation metadata
    shulePreview.ts             # Sample interactive lesson transcript & step data for InsideShulePreview
  styles/
    tokens.css                  # Brand-native daylight design tokens
    global.css                  # Reset, typography, focus rings, layout container, utilities
  App.tsx                       # Top-level state (active pathway filter, search query, dialogs)
  main.tsx                      # React root mount
```

Only create files when needed by an implemented feature — avoid empty placeholder directories or unused abstractions.

## State & Data Boundaries

- **Client UI state** lives close to the component that owns it:
  - `App.tsx` owns dialog state (`selectedCourse`, `authView`) and shared catalogue filter/search state so hero pathway quick-picks and header search can jump directly into the catalogue or open a course.
  - `InsideShulePreview.tsx` owns its local interactive toggles (`showKslPip`, `showCaptions`, `activeTranscriptIndex`, `activeStep`).
- **Typed catalogue data** (`src/data/catalog.ts`) cleanly isolates content from JSX so a future API/CMS can replace static arrays without rewriting components.
- **No fake persistence**: Never store personal learner data in `localStorage` as a substitute for a real backend auth service.

## Accessibility & Reduced-Motion Architecture

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and a visible-on-focus `Skip to content` link.
- Native `<button>`, `<a>`, `<input>`, `<select>` elements before ARIA; ARIA added only where needed (`role="dialog"`, `aria-modal`, `aria-pressed`, `aria-expanded`, `aria-live="polite"`).
- `prefers-reduced-motion: reduce` disables hover lifts and smooth scroll transitions while preserving all functionality.

## Deployment Boundary

- Build output: Vite static bundle in `dist/` (`bun install && bun run build`).
- Hosting target: **Render** static site (connected via Antigravity Render MCP).
- All work happens on `main`; features are built, visually verified with Playwright CLI, and committed locally before a single wholesome push to GitHub and Render deployment.
