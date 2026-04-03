# MedReport — Design System v1.0

## Direction: Clinical Precision
Stripe-quality medical SaaS. Deep navy + pure white + teal accent.
Professional, trustworthy, zero AI-template patterns.

---

## Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--c-navy` | `#0A2540` | Primary bg, nav, dark sections |
| `--c-navy-2` | `#0D3461` | Hover states on dark |
| `--c-teal` | `#06B6D4` | Accent, CTAs, highlights |
| `--c-teal-l` | `#22D3EE` | Teal hover |
| `--c-teal-xl` | `#67E8F9` | Teal on dark bg text |
| `--c-bg` | `#F8FAFC` | Page background |
| `--c-surface` | `#FFFFFF` | Cards, panels |
| `--c-text` | `#1E293B` | Primary text |
| `--c-muted` | `#64748B` | Secondary text |
| `--c-border` | `#E2E8F0` | Dividers, borders |

## Typography

- **Heading**: Figtree (Google Fonts) — weights 400/500/600/700/800
- **Body**: Noto Sans (Google Fonts) — weights 400/500
- **Code**: system monospace

| Usage | Size | Weight | Font |
|-------|------|--------|------|
| H1 hero | clamp(2.5rem, 5vw, 3.75rem) | 800 | Figtree |
| H2 section | clamp(1.75rem, 3vw, 2.5rem) | 800 | Figtree |
| H3 card | 1rem–1.1rem | 700 | Figtree |
| Body | 0.875rem–1rem | 400 | Noto Sans |
| Label/eyebrow | 0.75rem | 700 | Noto Sans |

## Spacing (4px base)

`--s-1:0.25rem` `--s-2:0.5rem` `--s-3:0.75rem` `--s-4:1rem`
`--s-6:1.5rem` `--s-8:2rem` `--s-12:3rem` `--s-16:4rem` `--s-20:5rem`

## Radii

`--r-sm:6px` `--r-md:10px` `--r-lg:16px` `--r-xl:24px`

## Shadows

`--sh-sm: 0 1px 3px rgba(0,0,0,0.08)`
`--sh-md: 0 4px 20px rgba(0,0,0,0.10)`
`--sh-lg: 0 12px 40px rgba(0,0,0,0.15)`

---

## Pages

### 1. Landing (index.html)
- Nav: sticky, navy, logo + "Open App" CTA
- Hero: navy bg + dot grid, split 50/50, left-aligned H1, right demo card
- Feature strip: 4 items horizontal, teal top border, white bg
- How It Works: 3 numbered steps on slate-50
- Pretext section: navy bg, left text + stats, right code + bar chart
- Footer: navy, minimal

### 2. App (app.html)
- Nav: sticky, navy, "← Home" back link + perf badge
- Two-panel: 360px sidebar (form) + flex-1 main (report)
- 6 color-coded report section cards
- Streaming cursor animation
- Pretext badge in header

---

## Anti-patterns avoided
- No purple/blue-purple gradients
- No emoji as design elements → inline SVG only
- No centered hero
- No 3-column symmetric feature grid
- No generic copy ("unlock the power of...")
- No wave SVG dividers
