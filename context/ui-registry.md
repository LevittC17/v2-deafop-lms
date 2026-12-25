# UI Registry — `v2-deafop-lms`

This registry tracks every UI component in Version 2, its visual/functional patterns, and its current status. Update this file whenever a component is built or refined (and follow the `imprint` skill to capture visual patterns).

| Component | File | Responsibility | Status |
| --- | --- | --- | --- |
| `SiteHeader` | `src/components/SiteHeader.tsx` | Sticky daylight header: DEAFOP logo left, navigation + More learning dropdown, quick Search focus/trigger, `Sign in` and `Start learning` actions, responsive mobile drawer. | Implemented |
| `HeroSection` | `src/components/HeroSection.tsx` | Sunlit split hero: headline, instant pathway quick-jump pills, primary CTA, and direct native YouTube Orientation Video embed (`MGGGcwrP0a4`, `0:14`, KSL/Captions/Transcript badges). | Implemented |
| `CatalogueSection` | `src/components/CatalogueSection.tsx` | Inline search input, pathway filter tabs with live counts, Bento course grid, and "More in the Shule Library" strip. | Implemented |
| `CourseCard` | `src/components/CourseCard.tsx` | Photoreal WebP thumbnail, pathway tag, video count, concise summary, topic pills, accessibility format chips, and Course Detail trigger. | Implemented |
| `InsideShulePreview` | `src/components/InsideShulePreview.tsx` | Non-gated interactive preview of the Deaf-first classroom: lesson frame, toggleable KSL PiP window, live caption bar, clickable transcript lines, 4-step journey strip, and signup CTA. | Implemented |
| `Dialog` | `src/components/Dialog.tsx` | Accessible modal shell with Escape close, backdrop close, scroll lock, and focus restoration. | Implemented |
| `CourseDetailDialog` | `src/components/CourseDetailDialog.tsx` | Full course detail view: pathway context, summary, video count, topics list, accessibility note, planned checks/certificate info, and action buttons. | Implemented |
| `AuthDialog` | `src/components/AuthDialog.tsx` | Learner sign-in and create-profile preview modal (`name`, `phone or email`, `gender`, `learner type`) with honest non-connected confirmation state. | Implemented |
| `PartnerRecognition` | `src/components/PartnerRecognition.tsx` | Verified DEAFOP funders & knowledge partners grid using official logo assets. | Implemented |
| `SiteFooter` | `src/components/SiteFooter.tsx` | DEAFOP brand summary, Explore Shule links, About DEAFOP links, and copyright bar. | Implemented |

## Recorded Visual Patterns (Updated as Components Are Built)

- **Daylight Bento Surface**: White (`#FFFFFF`) cards on Warm Paper (`#F7F8F5`) with `1px solid var(--color-border)`, `1rem` radius, subtle `--shadow-card`, lifting `2–3px` on hover.
- **Pathway Identity Pairing**: Pathway 01 (`↗` Cobalt `#1F5FA8`), Pathway 02 (`◈` Leaf `#2F7D4A`), Pathway 03 (`✦` Amber `#7A4B08` on `#FDF4E4`) — always paired with icon and text label so color is never the sole indicator.
- **Media Framing & Zero Autoplay**: Hero orientation embeds the native YouTube player directly (`youtube-nocookie.com/embed/MGGGcwrP0a4?start=14&rel=0`, never autoplaying) so the KSL signer appears immediately on load; all course cards tune `object-position` to keep faces and signing hands fully visible.
- **Dark Classroom Stage Contrast**: Only the Inside Shule video viewport uses `#0F1923` with a green-bordered KSL PiP window and high-contrast caption bar synced to the light-mode clickable transcript panel beside it.
- **Version 3 Dark Mode Variation (`[data-theme="dark"]`)**: Header sun/moon toggle switches cleanly to Obsidian Studio (`#080D16` / `#111927`, `Space Grotesk`), transforming the hero into a centered cinema-stage broadcast layout, making the featured course card a 2-column horizontal Bento spotlight on desktop, and placing crisp light pills behind partner logos for full legibility.
