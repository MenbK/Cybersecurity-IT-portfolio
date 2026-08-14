# Design Direction

## Why not the template's look

The template's identity is restrained cyberpunk: near-black navy backgrounds, cyan/green neon
glow on every hover state, Space Mono + Inter, an orbiting-shield hero with floating shield/lock
emoji, glowing circular timeline nodes, and centered section headers with a gradient underline
rule. Changing hex values alone would still read as "the same template, recolored." This project
changes the underlying visual grammar, not just the palette.

Given the actual profile — UN service, NIST/ISO 27001 policy authorship, 8 years of technical
lecturing, heavy documentation/SOP/RFx work, current SOC/SIEM operations — **clean enterprise
security / technical editorial** fits far better than tactical/cyberpunk. This reads as
credible to a hiring manager evaluating a mid-to-senior analyst, not as a student's cyberpunk
side project.

## Visual identity

**Direction:** Clean enterprise security, technical-editorial. Left-aligned grid layout,
generous whitespace, typographic hierarchy and hairline borders carry the design — not glow
effects. One restrained accent color used sparingly for signal (links, active states, key
numbers), not as a wall-to-wall wash.

## Color palette

Dark-mode-first, low-chroma graphite base with a single warm accent (deliberately not
cyan/green, to break the template's signature):

| Token | Hex | Use |
|---|---|---|
| `surface-0` (page bg) | `#0b0d10` | Base page background |
| `surface-1` (card bg) | `#131619` | Card/panel background |
| `surface-2` (raised) | `#191d21` | Hover/raised surface |
| `border` | `#262b31` | Hairline borders/dividers |
| `border-strong` | `#3a4148` | Emphasized borders, active states |
| `text-primary` | `#eef1f4` | Headings, primary text |
| `text-secondary` | `#9aa3ae` | Body copy, secondary text |
| `text-muted` | `#666f79` | Meta text, timestamps, captions |
| `accent` (signal) | `#c98a3d` | Links, active nav, key figures, focus ring |
| `accent-soft` | `#c98a3d` at 12–20% alpha | Badge backgrounds, subtle highlight fills |
| `accent-secondary` | `#5b7b93` (slate blue) | Secondary tags/badges only — used sparingly |

Light mode is not implemented in this milestone (template was dark-only; `siteConfig.theme` stays
`dark`). Only the CSS custom properties needed for the current dark experience are defined.

## Typography

- **Sans (headings + body):** IBM Plex Sans — geometric, technical, legible, distinct from the
  template's Inter.
- **Mono (labels, dates, tags, nav codenames, meta):** IBM Plex Mono — replaces Space Mono.
- Headings use tighter tracking and a clear weight scale (600/700), not glow or gradient text.
- Body copy stays left-aligned; section intros are not centered (template centers everything).

## Spacing & layout language

- 12-column editorial grid, generous vertical rhythm between sections (`py-24`+).
- Section headers: small mono eyebrow label (e.g. `01 — Experience`) + left-aligned heading, no
  centered gradient underline rule.
- Cards: hairline `border` + `surface-1` background, square-ish corners (`rounded-md`, not
  `rounded-2xl` pill shapes), no glow shadows. Hover state raises the border to `border-strong`
  and nudges the surface to `surface-2` — no `box-shadow` neon glow.
- Timeline (Experience): a single left-aligned vertical rule with square tick marks, not glowing
  circular nodes with a zigzag layout.

## Component language

- Buttons: solid `accent` fill for the primary action only (resume download / contact); outline
  style for everything else. No `shadow-neon-*` hover glow anywhere.
- Badges/tags: bordered pill in `text-secondary`, `accent` used only for 1–2 emphasized tags
  (e.g. "Current role").
- Icons: `lucide-react` line icons only. No emoji used as iconography (template used 🛡️ ⚛️ 💻 🔐
  🔵 as section icons/avatars) — emoji read as decorative, not credible.
- No profile photo exists for Menbere. The identity mark is typographic: initials "MK" in a
  bordered monogram tile, not a placeholder/stock face and not a hacker-hoodie icon.

## Animation philosophy

- Smooth, directional, restrained scroll reveals (opacity + small `y` translate on
  `whileInView`, once) — kept from the template where they already work well.
- Removed: infinite orbiting particle rings, pulsing shield glow, floating emoji badges, the
  custom SVG glow cursor, and the animated matrix-scan background wash. These are pure
  decoration with no comprehension value and they reinforce the cyberpunk signature this project
  is moving away from.
- Any looping/infinite animation (e.g. a subtle hero accent) must be gated behind
  `useReducedMotion()` from `framer-motion` in addition to the existing global
  `prefers-reduced-motion` CSS rule, because Framer Motion's JS-driven `animate` loops are not
  stopped by CSS alone.
- Hover feedback uses border/background transitions and small transform nudges
  (`translate-x-1`), not scale-and-glow.

## Interaction philosophy

- Primary navigation stays a floating side-rail on desktop and a header dropdown on mobile
  (existing pattern retained — it works and is accessible), restyled to the new palette/shape
  language (square-ish icon tiles, `accent` active state instead of neon-glow active state).
- Focus states: visible `accent`-colored ring on every interactive element (existing
  `focus-visible` utility retained, recolored to `accent`).

## Responsive approach

- Mobile-first Tailwind breakpoints, verified at ~390px and ~1440px per `CLAUDE.md`.
- Timeline and grid layouts collapse to a single column below `md`; no horizontal scroll is
  introduced anywhere.

## Accessibility principles

- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`) retained from
  the template's existing structure.
- Contrast: `text-secondary` (`#9aa3ae`) on `surface-0`/`surface-1` and `accent` (`#c98a3d`) on
  dark surfaces both verified to meet WCAG AA for body/UI text at the sizes used.
- No nested interactive controls; touch targets kept ≥44px in the nav and buttons.

## Imagery / asset direction

- No stock "hacker" imagery, no code-rain, no fake terminal windows.
- No invented client/project screenshots. Where the template had project screenshots for
  projects that aren't Menbere's, those images and the projects are removed rather than
  reused for different labels.
- Open Graph image is generated at build time from code (`opengraph-image.tsx` using
  `next/og`), styled with the same typographic system, rather than sourced from a static
  template asset.
