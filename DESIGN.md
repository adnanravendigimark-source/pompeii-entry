---
name: Pompeii Entry Tickets
description: Warm, archaeological booking guide for Pompeii tickets and tours
colors:
  volcanic-olive: "#243010"
  volcanic-olive-mid: "#36451B"
  pompeian-red: "#A8432B"
  ochre-gold: "#B58A38"
  ochre-gold-light: "#C99E4B"
  ochre-gold-deep: "#9E762E"
  alabaster: "#FAF9F6"
  soft-stone: "#F3EFE6"
  roman-sand: "#E8E2D5"
  fresco-sage: "#E2E8D8"
  ash-text: "#4A4E44"
  ash-text-muted: "#5D6456"
  ink: "#2B2420"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, ui-serif, serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, ui-serif, serif"
    fontSize: "2.15rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, ui-serif, serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.2em"
  script:
    fontFamily: "Alex Brush, cursive"
    fontWeight: 400
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "32px"
  section-mobile: "80px"
  section-desktop: "96px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.volcanic-olive}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.volcanic-olive-mid}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.volcanic-olive}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.volcanic-olive}"
    textColor: "{colors.white}"
  card-tour:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.3xl}"
    padding: "24px"
  tile-image:
    backgroundColor: "{colors.pompeian-red}"
    rounded: "{rounded.2xl}"
  chip-eyebrow:
    backgroundColor: "{colors.alabaster}"
    textColor: "{colors.ochre-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 14px"
  badge-gold:
    backgroundColor: "{colors.ochre-gold}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
---

# Design System: Pompeii Entry Tickets

## Overview

**Creative North Star: "The Excavated Fresco"**

The site should feel like a restored Pompeian wall: a warm alabaster plaster ground, dark volcanic-olive lettering, and small, deliberate touches of Pompeian red and ochre gold where a fresco painter would have spent pigment. Serif headlines carry the classical voice; a plain system sans carries everything practical (prices, times, instructions) so facts read quickly.

Density is moderate. Sections breathe on generous vertical rhythm, real photography of the site does the emotional work, and the interface stays refined and restrained: soft shadows, gentle rounding, uppercase tracked labels. Nothing shouts; confidence comes from clarity and honest information, because visitors are deciding where to spend money.

**Key Characteristics:**
- Warm alabaster and stone backgrounds, never pure white pages
- Cormorant Garamond for all headings; system sans for body and data
- Volcanic olive is the working colour (text, primary buttons); red and gold are accents
- Real, correctly identified Pompeii photography only
- Soft, lift-on-hover depth; refined and restrained components

## Colors

A sun-warmed earth palette: plaster neutrals, volcanic dark, and two fresco pigments.

### Primary
- **Volcanic Olive** (#243010): headings, body text, primary buttons, dark trust icons. The site's working colour.
- **Volcanic Olive Mid** (#36451B): hover state for olive buttons and dark surfaces.

### Secondary
- **Pompeian Red** (#A8432B): brand accent exposed as `maya-emerald`/`maya-jungle` in Tailwind (legacy names from the cloned repo). Section CTA buttons, numbered ticks, image tile fallbacks.

### Tertiary
- **Ochre Gold** (#B58A38): eyebrows, laurel ornament, thin dividers, "best seller" badges. Light (#C99E4B) and deep (#9E762E) steps for gradients and hover.

### Neutral
- **Alabaster** (#FAF9F6): page background and hero wash.
- **Soft Stone** (#F3EFE6) and **Roman Sand** (#E8E2D5): alternating section bands, borders, quiet fills.
- **Fresco Sage** (#E2E8D8): rare cool relief tint.
- **Ash Text** (#4A4E44) / **Ash Text Muted** (#5D6456): secondary copy and captions.
- **Ink** (#2B2420): long-form rich text in articles.

### Named Rules
**The Pigment Budget Rule.** Pompeian red and ochre gold together cover no more than about 10% of any screen; the rest is plaster and olive.

**The Legacy Name Rule.** Tailwind names `maya`, `chichen`, `emerald`, `navy` are inherited from another project. Use them by their resolved value (above), and don't add new tokens under those names.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, ui-serif fallback), weights 500–700, italic available
**Body Font:** system-ui (with -apple-system, sans-serif)
**Script Font:** Alex Brush (decorative accents only, rarely)

**Character:** A high-contrast classical serif against a neutral system sans: museum label above, practical guidebook below.

### Hierarchy
- **Display** (700, 72px desktop / 36px mobile, 1.05): hero H1 only.
- **Headline** (700, ~34px desktop / 24px mobile, 1.2): section H2s.
- **Title** (600, 16–20px, 1.35): card titles, H3s.
- **Body** (400–500, 14–17px, 1.6): paragraphs, max ~65ch.
- **Label** (700, 12–13px, 0.2em tracking, uppercase): eyebrows, button text, badges.

### Named Rules
**The One Serif Rule.** Every heading uses the display font (`font-display`). The current hero H1 uses Tailwind's `font-serif` (Georgia); that is drift, not a variant.

## Layout

Centred container of 1280px (`max-w-7xl`) with 16px mobile / 32px desktop gutters. Sections use 80px mobile / 96px desktop vertical padding and alternate alabaster and white bands, separated by hairline stone borders. Content sections are two-column on large screens (text beside a 2×2 image grid or card list) and stack on mobile. The tour grid is 1 → 2 → 3 columns. The hero is full-bleed photography with a left-to-right alabaster wash holding the copy column (max ~640px).

## Elevation & Depth

Hybrid: tonal banding does most of the separation, with soft ambient shadows on interactive surfaces. Shadows grow on hover and cards lift slightly; nothing floats at rest.

### Shadow Vocabulary
- **Rest** (`shadow-sm`: 0 1px 2px rgba(0,0,0,0.05)): buttons, chips, cards at rest.
- **Raised** (`shadow-md`): image tiles, hovered buttons.
- **Lifted** (`shadow-2xl` with `-translate-y-1`): hovered tour cards only.

### Named Rules
**The Lift-on-Intent Rule.** Depth increases only in response to hover or focus; resting surfaces stay low.

## Shapes

Gently softened, never sharp and never bubbly. Buttons use 8px corners, image tiles 16px, tour cards 24px, and badges and eyebrows full pills. Images are always clipped to their container's radius.

## Components

Refined and restrained: quiet surfaces, precise labels, motion only on intent.

### Buttons
- **Shape:** gently curved (8px)
- **Primary:** volcanic olive fill, white uppercase tracked label, 14×28px padding
- **Hover / Focus:** olive mid, slight lift (-2px) and a stronger shadow; trailing arrow nudges right
- **Secondary:** white/translucent fill with a 30% olive border; fills olive on hover
- **Section CTA:** Pompeian red fill, used inside content sections

### Chips
- **Eyebrow:** alabaster pill with stone border, ochre-gold uppercase label, optional emoji or laurel
- **Badge:** ochre-gold gradient pill with white text ("Best seller")

### Cards / Containers
- **Corner Style:** 24px (tour cards), 16px (image tiles)
- **Background:** white on alabaster
- **Shadow Strategy:** Rest → Lifted on hover
- **Border:** none on tour cards; stone-200 hairline on image tiles
- **Internal Padding:** 24px

### Navigation
Sticky white header; logo left, sans nav links centred, an olive "Book now" button right. The active link is gold with an underline. Mobile collapses to a menu.

### Hero (signature)
Full-bleed real Pompeii photograph, alabaster wash from the left, laurel and gold eyebrow, display headline, gold divider, rich-text subheading, two CTAs, and three trust badges with outlined olive icons.

## Do's and Don'ts

### Do:
- **Do** use only real, correctly identified Pompeii photographs (public domain/CC0, or credited).
- **Do** set every heading in Cormorant Garamond (`font-display`).
- **Do** keep red and gold to accents (Pigment Budget Rule).
- **Do** keep prices, hours and instructions in the system sans for scannability.

### Don't:
- **Don't** use photos of other Roman sites (Rome's Forum, Nîmes arena) presented as Pompeii.
- **Don't** introduce new colours outside this palette or new tokens under legacy names.
- **Don't** make claims in UI badges the business can't back (for example round-the-clock support).
