---
name: "Sakura Bloom"
description: "Warm, welcoming cherry blossom and frosted glassmorphism design system for a lifestyle content creator portfolio."
---

## Overview

Sakura Bloom is a warm, soft, and modern light-mode design system crafted for a lifestyle content creator's portfolio. It pairs frosted glassmorphism cards (`backdrop-filter: blur(12px)`), generous `24px` rounded corners, and gentle rose-tinted drop shadows with a sunlit sakura cream-to-blush canvas. The aesthetic feels personal, inviting, and tactile—never cluttered—with delicate cherry blossom branch accents and responsive petal micro-interactions.

## Colors

The palette anchors on warm sakura cream and soft blush surfaces, accented by cherry blossom pink for gentle highlights and deep berry rose for high-contrast buttons and interactive focus.

- **Sakura Cream & Soft Blush:** Background gradient from `#FFFDF9` to `#FFF0F5` creates an airy, sunlit canvas.
- **Cherry Blossom Pink (`#FFB7C5`):** Used for soft borders, wreaths, pill containers, and ambient petal accents.
- **Accent Rose (`#C2185B`):** Deep berry rose reserved for primary calls to action, active filter states, and readable highlights.
- **Soft Charcoal (`#3D2C35`):** Warm, high-contrast ink for effortless reading on cream and blush surfaces.

```yaml
colors:
  sakura-cream: "#FFFDF9"
  soft-blush: "#FFF0F5"
  cherry-blossom-pink: "#FFB7C5"
  accent-rose: "#C2185B"
  soft-charcoal: "#3D2C35"
  light:
    primary: "#C2185B"
    on-primary: "#FFFFFF"
    primary-container: "#FFB7C5"
    on-primary-container: "#3D2C35"
    secondary: "#9C3E59"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFD9DF"
    on-secondary-container: "#3D2C35"
    background: "#FFFDF9"
    on-background: "#3D2C35"
    surface: "#FFFDF9"
    surface-container-low: "#FFF0F5"
    surface-container: "#FFE8EB"
    surface-container-high: "#FDE2E5"
    surface-container-highest: "#F7DCE0"
    on-surface: "#3D2C35"
    on-surface-variant: "#6D595D"
    outline: "#8D6F75"
    outline-variant: "#E1BEC4"
```

## Typography

A warm editorial pairing: **Playfair Display** brings graceful, rounded serif charm to headings and creator greetings, while **Plus Jakarta Sans** keeps bios, navigation, and video metadata crisp and friendly across mobile viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile-first fluid layout designed for visitors arriving from Instagram and Facebook bio links (`375px`+), scaling gracefully to a `1120px` centered max-width container on tablet and desktop. An 8px base spacing rhythm keeps cards, pills, and sections airy and balanced.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **Frosted Glassmorphism** (`rgba(255, 253, 249, 0.72)` with `backdrop-filter: blur(12px)`) paired with soft rose-tinted ambient shadows (`0 12px 32px -8px rgba(194, 24, 91, 0.12)`) and delicate `1px` translucent blush borders (`rgba(255, 183, 197, 0.45)`). Avoid harsh dark shadows or heavy opaque borders.

## Shapes

Soft, organic corners define the UI. Cards and frosted containers use `24px` (`rounded-xl`), interactive chips and primary buttons use pill rounding (`9999px`), and nested media thumbnails step down to `16px` (`rounded-lg`) inside `24px` padded frames.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is springy, playful, and organic—like petals catching a breeze. Buttons bounce gently on hover (`scale(1.05)`) and press (`scale(0.95)`), while primary clicks trigger a 500ms–700ms petal-burst and sakura wave transition before opening modals or links. All ambient and interactive particle animations respect `prefers-reduced-motion` and provide a corner pause/resume toggle.

```yaml
motion:
  button-spring:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  petal-transition:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Warm, welcoming, and personal—written in first person as a friendly creator inviting her community in. Use sentence case for headings and buttons, clear verb-led CTAs ("Follow on Instagram", "Watch on Facebook"), and authentic community numbers (`tabular-nums`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
