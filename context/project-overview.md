# DEAFOP Shule (Version 2) — Project Overview

## Purpose

Build **Version 2** of the DEAFOP Shule Learning Management System (`https://shule.deafopkenya.org/`): a fast, daylight-studio, **Visual-First Modern Learning Hub**.

This repository exists alongside **Version 1** (`deafop-immersive` — *"The Cinematic Learning World"*) so the client (Deaf Outreach Program / DEAFOP Kenya) can compare two genuinely distinct product philosophies side by side:

- **Version 1 (`deafop-immersive`)**: Scroll-driven cinematic storytelling with high emotional impact.
- **Version 2 (`v2-deafop-lms`)**: Task-first, ultra-fast, low-bandwidth friendly learning hub optimized for Kenyan mobile-data users, designed to get learners into a KSL-accessible course in 1–2 clicks.

## Audience

- **Deaf learners** who use Kenyan Sign Language (KSL), captions, written English, or a combination.
- **Hearing learners** using the same inclusive platform.
- **Educators, facilitators, and partners** who need to browse, understand, and share DEAFOP's learning offer.

Learner type is always self-selected by the learner. Never infer deafness, hearing status, gender, or ability from device or behavioral data.

## Product Scope (Version 2)

To keep Version 1 and Version 2 an apples-to-apples comparison with honest product boundaries:

1. **Above-the-fold Split Hero**: Clear headline, instant pathway quick-jump pills, inline course search, and a user-controlled Orientation Video card (verified YouTube video `MGGGcwrP0a4`, starting at `0:14`, never autoplaying, paired with explicit KSL, Captions, and Transcript indicators).
2. **Inline Visual-First Pathway & Course Catalogue**: Bento-style explorer using verified `catalog.ts` data (3 pathways, 4 core courses, 3 entrepreneurship learning units, plus the `additionalLibraryItems` section for Form 4 subjects, KSL vocabulary, and learning media). Filterable by pathway and searchable inline without leaving the page.
3. **Course Detail Experience**: Accessible detail modal/drawer presenting summary, video count, topics, accessibility format note (KSL/captions/transcript availability), planned course checks/certificate path, and a clear next step.
4. **"How Learning Works Inside Shule" Preview**: A compact, non-gated interactive visual showcase on the landing page demonstrating the Deaf-first classroom (lesson video frame + toggleable KSL picture-in-picture window + live caption bar + clickable transcript preview + certificate/CV progression) funneling to a *"Create your free profile to start"* CTA.
5. **Learner Auth / Profile Preview**: Sign-in and Create Profile modal (`name`, `phone or email`, `gender`, `learner type`) clearly labelled as a frontend preview not yet connected to backend account services.
6. **Partner Recognition & Footer**: Verified DEAFOP funders and knowledge partners (`11` verified marks) and official Shule/DEAFOP links.

### Out of Scope (Backend / Post-Login)

Authentication persistence, live pre-assessments, module progress tracking, certificate issuance, CV generation, analytics persistence, and mobile app sync (`org.deafop.digital_library`) belong behind backend services and are not faked in this frontend prototype.

## Known Verified Source Material

- **Brand assets** (copied from `deafop-immersive/public/assets/`): `deafop-logo-transparent.png`, `deafop-mark-transparent.png`, 11 partner logos in `public/assets/partners/`, and photoreal WebP scenes in `public/assets/world/`.
- **Orientation video**: User-provided YouTube video `MGGGcwrP0a4` starting at `0:14` (always user-controlled; click-to-play facade or native iframe without autoplay).
- **Catalogue data**: Verified public library items from `shule.deafopkenya.org` (Life & Employability Skills, Academic Learning, Language & Communication, CSE Learning Media).

## Working Principles

- Deaf-first accessibility and learner dignity — equal participation, never pity or deficit framing.
- Crisp daylight contrast (WCAG AAA targets for primary ink on surfaces).
- Fast first paint and low-bandwidth friendliness (static WebP imagery, zero heavy WebGL/canvas loops).
- Never invent course content, partner endorsements, fundraising numbers, or learner outcomes.
