---
version: alpha
name: Philly Phone Repair — Atelier Glass
description: Warm editorial stationery paired with oxblood craft accents and iOS-inspired Liquid Glass interactive surfaces.
---

# Philly Phone Repair Design System

## Overview

**Atelier Stationery meets Precision Hardware Craft.** The interface reads like an independent Center City Philadelphia watchmaker's service counter: warm alabaster paper surfaces, calm editorial serif headlines, generous breathing room, and disciplined oxblood-burgundy accents reserved for clear customer actions.

Interactive controls—buttons, floating helpers, navigation bars, filter pills, and drawers—sit above the warm canvas as tactile, iOS-style **Liquid Glass** lenses with subtle backdrop blur, top-edge specular highlights, and crisp hairline rims. The result feels both trustworthy for high-value device repairs and unmistakably modern on mobile and desktop.

- **Audience:** Everyday Philadelphia residents and students needing fast, honest phone, tablet, laptop, or console repairs, plus shop staff managing bookings, orders, and inventory.
- **Tone:** Warm, direct, unhurried, and transparent—never noisy, neon, or cluttered like a generic electronics mall kiosk.
- **Multi-brand architecture:** Concrete palette values live in `@contracts/brand-colors.json` and resolve through `--brand-*` CSS custom properties in `@src/index.css`, allowing secondary storefronts to re-theme from environment variables without changing markup.

## Colors

```yaml
colors:
  primary: "#7F1D1D"
  primary-dark: "#5C1515"
  primary-light: "#9B2C2C"
  secondary: "#F3D5D8"
  secondary-dark: "#E8B8BE"
  secondary-light: "#FAE9EB"
  surface: "#FFFDF7"
  surface-elevated: "#FFFFFF"
  ink: "#2B1A18"
  border-subtle: "#EADCDC"
```

The palette anchors every page in warm ivory paper and deep espresso ink, with oxblood burgundy carrying primary conversion energy and pale blush softening secondary containers.

- **Primary (`{colors.primary}`):** Deep oxblood burgundy for primary CTAs (`Book a Repair`, `Add to cart`, `Confirm Booking`), active category tabs, and key prices.
- **Primary Dark / Light (`{colors.primary-dark}`, `{colors.primary-light}`):** Vertical gradient stops for tinted Liquid Glass buttons and pressed/hover states.
- **Secondary (`{colors.secondary}`, `{colors.secondary-light}`, `{colors.secondary-dark}`):** Warm rose-blush tints for icon wells, notice callouts, subtle divider borders, and frosted glass hover washes.
- **Surface (`{colors.surface}`):** Warm alabaster ivory (`#FFFDF7`), softer and more editorial than sterile `#FFFFFF`, serving as the default page canvas.
- **Surface Elevated (`{colors.surface-elevated}`):** Pure white cards, pricing tables, and high-clarity glass overlays floating above `{colors.surface}`.
- **Ink (`{colors.ink}`):** Warm espresso-charcoal (`#2B1A18`) for body copy, headings, and dark glass floating controls (never harsh `#000000`).
- **Subtle Border (`{colors.border-subtle}`):** Delicate hairline framing for editorial cards, inputs, and table dividers.

## Typography

```yaml
typography:
  headline-display:
    fontFamily: Playfair Display
    fontSize: 4.5rem
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 1.5rem
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Inter
    fontSize: 0.6875rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.2em
```

**Playfair Display** brings editorial warmth and craftsmanship to hero statements, page titles, and metric numerals, while **Inter** handles UI controls, pricing tables, booking forms, and tabular numbers with high legibility.

- Italic emphasis inside `{typography.headline-display}` highlights a single keyword in `{colors.primary}` (e.g., *Professional* Repair).
- Prices, order totals, cart quantities, and stock counts use `tabular-nums` so numbers align cleanly across tables and summaries.
- Eyebrow labels use `{typography.label-caps}` in uppercase with generous tracking (`0.2em`–`0.35em`).

## Layout

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section-y: 96px
  container-max: 1280px
```

Layouts follow an editorial magazine rhythm on an `8px` base grid (`{spacing.sm}`), pairing centered introductory headers with generous section breathing room (`{spacing.section-y}`).

- **Page container:** Max width `{spacing.container-max}` with `20px` horizontal padding (`px-5`).
- **Section cadence:** Page hero headers open on a soft vertical wash from `{colors.secondary-light}` into `{colors.surface}`, followed by white editorial cards separated by `{spacing.lg}` (`24px`) gaps.
- **Sticky summaries:** Cart and Checkout pages use an asymmetric two-column desktop grid (`1.6fr / 1fr`) with a sticky glass-rimmed order summary card.

## Elevation & Depth

Depth is expressed through layered translucency, crisp `1px` specular borders, and soft warm shadows rather than heavy dark drop shadows.

- **Level 0 — Paper Canvas:** Solid `{colors.surface}` or soft gradient wash (`{colors.secondary-light}` → `{colors.surface}`).
- **Level 1 — Editorial Card:** `{colors.surface-elevated}` with a `1px` border (`{colors.secondary}` / `{colors.border-subtle}`), subtle top sheen, and gentle lift (`-translate-y-1.5`) on hover.
- **Level 2 — Frosted Navigation & Toolbars:** `backdrop-filter: blur(20px) saturate(180%)` over translucent `{colors.surface}` (`90%`–`94%` alpha) with a crisp bottom hairline and soft warm shadow.
- **Level 3 — Liquid Glass Controls & Floating Modals:** `backdrop-filter: blur(18px) saturate(180%)`, top-edge inner white highlight (`inset 0 1px 0.5px rgba(255, 255, 255, 0.44)`), and delicate outer depth shadow (`0 10px 26px -10px`).

## Shapes

```yaml
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

Soft, organic curvature ties hardware precision to approachable hospitality:

- **Buttons, filter chips, search bars & badges:** `{rounded.full}` (`9999px`) pills and circular floating actions.
- **Form fields & icon wells:** `{rounded.md}` (`16px`).
- **Editorial cards, drawers & modal sheets:** `{rounded.lg}` (`24px`) to `{rounded.xl}` (`32px`).

## Motion & Micro-interaction

| Interaction | Duration | Timing Function |
| --- | --- | --- |
| Tactile press (`.glass-btn`) | `220ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Specular glass shimmer | `700ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Segmented pill glide (`layoutId`) | `360ms` | Spring (`stiffness: 420, damping: 34`) |
| Hover lift (cards & CTAs) | `300ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Scroll reveal & SVG path draw | `450ms–1200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Ambient orbit & craft ticker | `28s–48s` | `linear` (infinite, pauses on hover) |

Motion feels physical and restrained—never bouncy or distracting.

- **iOS Tactile Press:** Every `.glass-btn` compresses slightly (`scale(0.97)`) on `:active` over `220ms` and catches a subtle diagonal specular light sweep on hover.
- **Segmented Fluid Glide:** Navigation active pills, catalogue tabs, and assistant mode switchers use Framer Motion shared-layout springs (`layoutId`) so active highlights glide smoothly between choices like iOS segmented controls.
- **Hardware Telemetry & Craft Graphics:** Custom SVG + Framer Motion graphics (`@src/components/MotionGraphics.tsx` and `@src/components/HeroDevice.tsx`) visualize live diagnostics, precision orbital lines, and a continuous craft ticker using GPU-composited `transform` and `opacity` only.
- **Accessibility:** When `prefers-reduced-motion: reduce` is active, all animations, tickers, and pointer tilts collapse cleanly (`0.01ms` / static fallbacks) and `MotionConfig reducedMotion="user"` disables spring motion.

## Voice & Content Strategy

Copy is plainspoken, local, and transparent:

- Lead with clear outcomes and turnaround expectations (*"Same-day repairs. Lifetime warranty. Walk-ins welcome."*).
- Never invent prices or availability; state clearly when a free diagnostic or in-store confirmation applies.
- Keep action labels short and verb-led (`Book a Repair`, `Add to cart`, `Continue to checkout`, `Confirm Booking`).

## Components

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  button-secondary-hover:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.primary}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  button-light:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  card-editorial:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  badge-highlight:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 6px 14px
  badge-dark:
    backgroundColor: "{colors.secondary-dark}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 6px 14px
  input-editorial:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 16px 20px
  banner-accent:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  surface-subtle:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  divider-hairline:
    backgroundColor: "{colors.border-subtle}"
    textColor: "{colors.ink}"
```

Implementation lives in `@src/index.css` (`.glass-btn*`, `.glass-surface`, `.editorial-card`, `.editorial-input`) and `@src/components/ui/button.tsx`.

- **Primary Liquid Glass (`button-primary`):** `.glass-btn.glass-btn-primary` — translucent gradient between `{colors.primary-light}` and `{colors.primary-dark}`, white specular top rim, brand glow shadow.
- **Secondary Frosted Glass (`button-secondary`):** `.glass-btn.glass-btn-secondary` — high-clarity translucent white lens with `1px` `{colors.primary}` tint border and soft blush hover wash.
- **Obsidian Glass (`button-dark`):** `.glass-btn.glass-btn-dark` — smoked `{colors.ink}` glass for the floating AI assistant button and active category sub-filters.
- **Editorial Cards (`card-editorial`):** `.editorial-card` — crisp `{colors.surface-elevated}` surface with hairline `{colors.border-subtle}` border, subtle top highlight, and smooth hover elevation.

## Do's and Don'ts

- **Do** preserve warm `{colors.surface}` (`#FFFDF7`) as the dominant canvas so burgundy accents and glass buttons feel refined and readable.
- **Do** use `.glass-btn` primitives for pill CTAs, filter tabs, and floating actions so specular rims and `scale(0.97)` press physics stay consistent site-wide.
- **Do** keep every text/background pair at WCAG AA (`>= 4.5:1`) contrast, especially over translucent glass surfaces.
- **Do** ensure multi-brand tokens resolve via `--brand-*` CSS custom properties rather than hardcoding store names or hex colors in page components.
- **Don't** replace warm neutrals with cold slate grays or neon gradients.
- **Don't** clip corner badges on circular glass buttons with `overflow: hidden` when a badge protrudes outside the circle.
- **Don't** bypass `prefers-reduced-motion` or animate layout properties other than `transform` and `opacity`.
- **Don't** put unvalidated colors or broken token references in `DESIGN.md`; always verify with `designmd lint DESIGN.md`.
