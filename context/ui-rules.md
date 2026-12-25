# UI Rules — `v2-deafop-lms` (Visual-First Modern Learning Hub)

## Product Tone & Positioning

- Make learning feel clear, welcoming, practical, and worth returning to every day.
- Prioritize **speed to learning**: a learner should see pathways, search courses, and inspect a course detail in 1–2 clicks with zero scroll friction.
- Present Deaf and hearing learners as equal participants. Avoid pity, rescue, charity, or deficit framing.
- Use plain, scannable English with short sentences and zero dense walls of text.

## Daylight Studio Aesthetic

- Version 2 uses a crisp **Daylight Studio** visual identity built directly from DEAFOP's brand palette — intentionally distinct from Version 1's Fraunces + Golden-Hour cinema aesthetic.
- Primary canvas is **Bright Warm Paper** (`#F7F8F5`) paired with **crisp White** (`#FFFFFF`) bento cards and subtle hairline borders (`#DDE3DC`).
- Accents are **DEAFOP Cobalt** (`#1F5FA8`), **Growth Leaf** (`#2F7D4A`), and **Warm Amber** (`#E59A38`) — used purposefully for pathway identity, active states, and progress/certificate highlights.
- Target **WCAG AAA contrast** (`>= 7:1` where possible, strictly `>= 4.5:1` everywhere) for all body and heading ink on light surfaces.

## Navigation & Hierarchy

- Place the DEAFOP logo on the left of the sticky top bar; navigation links in the center; Search trigger and learner entry actions (`Sign in`, `Start learning`) on the right.
- Keep all three pathways discoverable above the fold (hero quick-picks) and immediately filterable in the inline Bento Catalogue:
  1. **Life skills & career readiness** (Cobalt)
  2. **Vocational & emerging skills** (Leaf)
  3. **Entrepreneurship & income readiness** (Amber)
- Surface the additional verified Shule library items (Form 4 subjects, KSL vocabulary, City Girl & Silent Cry) clearly below the core Bento Catalogue.
- Donor & partner recognition uses verified names and official marks only, remaining secondary to learner navigation.

## Deaf-First Accessibility & Media

- **Never autoplay video or audio.** The Hero Orientation Video (`MGGGcwrP0a4`, starting at `0:14`) loads only when the learner clicks play.
- Keep **KSL**, **Captions**, and **Transcript** badges clearly visible on course cards, the Orientation Video card, and the *"How learning works inside Shule"* showcase.
- Do not present machine-generated signing as authoritative KSL; keep accessibility notes honest where per-lesson formats vary.
- Preserve faces and hands in all photography crops (`object-position` tuned per image so signing hands and faces are never clipped).
- Never use color alone to convey pathway identity or interactive state — always pair with text labels and icons.
- Respect `prefers-reduced-motion: reduce`.

## Forms & Honest Product Boundaries

- Label every input explicitly; explain required fields and preview boundaries in plain text.
- Do not fake logged-in persistence or live backend grading. The *"How learning works inside Shule"* section is clearly framed as an interactive preview leading to *"Create your free profile to start"*.
- In supportive assessment messaging (self-checks / pre-assessments), emphasize review paths and never threaten to lock learners out.

## Donor & Brand Trust

- Use only verified DEAFOP partner names and approved marks from `public/assets/partners/`.
- Never invent enrollment statistics, completion percentages, fundraising claims, or partner endorsements.
