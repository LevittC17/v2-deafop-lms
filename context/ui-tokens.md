# UI Tokens — `v2-deafop-lms` (Daylight Studio)

All foreground/background pairs must be contrast-checked before release. Primary ink (`#112030`) on Warm Paper (`#F7F8F5`) and White (`#FFFFFF`) achieves WCAG AAA (`> 14:1`).

## Color Tokens

### Surfaces & Borders
| Token | Value | Use |
| --- | --- | --- |
| `--color-canvas` | `#F7F8F5` | Primary page background (Bright Warm Paper) |
| `--color-surface` | `#FFFFFF` | Bento cards, header, dialogs, inputs |
| `--color-surface-subtle` | `#EEF2EC` | Recessed containers, chip fills, preview chrome |
| `--color-border` | `#DDE3DC` | Card borders, dividers, input outlines |
| `--color-border-strong` | `#C3CEC2` | Hover borders and interactive outlines |

### Ink (Typography)
| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#112030` | Primary headings and body copy (AAA on white/paper) |
| `--color-ink-secondary` | `#3B4D5E` | Supporting descriptions and card summaries |
| `--color-ink-muted` | `#566879` | Eyebrows, metadata, captions (AA+ on white/paper) |

### Brand & Pathway Accents
| Token | Value | Use |
| --- | --- | --- |
| `--color-cobalt` | `#1F5FA8` | Primary brand CTA, links, Pathway 01 (Life & career) |
| `--color-cobalt-hover` | `#174B87` | Primary button hover/active state |
| `--color-cobalt-soft` | `#EBF3FC` | Pathway 01 tint, active chip background |
| `--color-leaf` | `#2F7D4A` | Growth/success accents, Pathway 02 (Vocational) |
| `--color-leaf-soft` | `#EAF5EE` | Pathway 02 tint, accessibility verified chips |
| `--color-amber` | `#E59A38` | Progress, certificate highlights, Pathway 03 (Business) |
| `--color-amber-ink` | `#7A4B08` | Accessible dark-amber text on `--color-amber-soft` |
| `--color-amber-soft` | `#FDF4E4` | Pathway 03 tint, certificate/highlight badge fill |

### Dark Media Frame (Inside Shule Lesson Preview Only)
| Token | Value | Use |
| --- | --- | --- |
| `--color-stage-bg` | `#0F1923` | Video player chrome & KSL PiP frame |
| `--color-stage-ink` | `#F7F8F5` | Captions and controls inside video stage |

## Typography

| Token | Value | Use |
| --- | --- | --- |
| `--font-display` | `'Plus Jakarta Sans', system-ui, sans-serif` | Headings, hero title, card titles, buttons |
| `--font-body` | `'DM Sans', system-ui, sans-serif` | Body copy, labels, transcripts, forms |
| `--text-hero` | `clamp(2.125rem, 4vw, 3.25rem)` | Hero H1 (`line-height: 1.1`, `letter-spacing: -0.025em`) |
| `--text-h2` | `clamp(1.625rem, 2.8vw, 2.25rem)` | Section headings (`line-height: 1.18`) |
| `--text-h3` | `1.125rem` | Bento card titles (`line-height: 1.3`) |
| `--text-body` | `1rem` | Default body (`line-height: 1.55`) |
| `--text-sm` | `0.875rem` | Metadata, chips, helper copy (`line-height: 1.45`) |

## Spacing, Radii & Elevation

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` | `0.25rem` | Tight icon/text gap |
| `--space-2` | `0.5rem` | Chip padding, small gaps |
| `--space-3` | `0.75rem` | Card internal rhythm |
| `--space-4` | `1rem` | Standard component gap |
| `--space-6` | `1.5rem` | Bento card padding & grid gap |
| `--space-8` | `2rem` | Section internal spacing |
| `--space-12` | `3.5rem` | Major section vertical rhythm |
| `--radius-control` | `0.625rem` | Inputs, buttons, search field |
| `--radius-pill` | `999px` | Filter chips, accessibility badges |
| `--radius-card` | `1rem` | Bento course cards and panels |
| `--radius-feature` | `1.375rem` | Hero video frame, Inside Shule stage, dialogs |
| `--shadow-card` | `0 1px 2px rgba(17, 32, 48, 0.05), 0 4px 12px rgba(17, 32, 48, 0.04)` | Subtle daylight elevation |
| `--shadow-hover` | `0 6px 20px rgba(17, 32, 48, 0.09)` | Card hover elevation |
| `--focus-ring` | `3px solid #1F5FA8` | Keyboard focus ring (`outline-offset: 3px`) |
| `--container-max` | `1200px` | Max content width |

## Version 3 Dark Mode Variation — Obsidian Studio (`[data-theme="dark"]`)

Toggled from the header sun/moon button (`src/styles/dark-theme.css`), transforming both palette and layout into a distinct third presentation option:

| Token | Value | Use |
| --- | --- | --- |
| `--color-canvas` | `#080D16` | Deep Obsidian Slate canvas with subtle aurora radial glow |
| `--color-surface` | `#111927` | Smoked-glass bento cards, panels, and dialogs |
| `--color-ink` | `#F1F5F9` | High-contrast Ice White primary text |
| `--color-cobalt` | `#38BDF8` | Luminous Electric Sky primary accent & Pathway 01 |
| `--color-leaf` | `#34D399` | Luminous Mint Emerald accent & Pathway 02 |
| `--color-amber` | `#FBBF24` | Solar Gold highlight & Pathway 03 |
| `--font-display` | `'Space Grotesk', system-ui, sans-serif` | Modern geometric studio display font |
