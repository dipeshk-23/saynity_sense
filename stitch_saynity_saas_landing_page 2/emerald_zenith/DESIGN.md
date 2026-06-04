---
name: Emerald Zenith
colors:
  surface: '#101510'
  surface-dim: '#101510'
  surface-bright: '#353b35'
  surface-container-lowest: '#0a0f0b'
  surface-container-low: '#181d18'
  surface-container: '#1c211c'
  surface-container-high: '#262b27'
  surface-container-highest: '#313631'
  on-surface: '#dfe4dc'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dfe4dc'
  inverse-on-surface: '#2c322d'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#94de2d'
  on-secondary: '#1f3700'
  secondary-container: '#7ac100'
  on-secondary-container: '#2c4900'
  tertiary: '#ffb3af'
  on-tertiary: '#650911'
  tertiary-container: '#fc7c78'
  on-tertiary-container: '#711419'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#acf847'
  secondary-fixed-dim: '#91db2a'
  on-secondary-fixed: '#102000'
  on-secondary-fixed-variant: '#304f00'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3af'
  on-tertiary-fixed: '#410005'
  on-tertiary-fixed-variant: '#842225'
  background: '#101510'
  on-background: '#dfe4dc'
  surface-variant: '#313631'
  surface-deep: '#060a07'
  surface-glass: rgba(255, 255, 255, 0.03)
  border-glow: rgba(16, 185, 129, 0.2)
  text-muted: '#94a3b8'
  accent-purple: '#6366f1'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  stack-gap: 12px
  grid-gutter: 16px
  desktop-max: 1200px
---

## Brand & Style

The design system is a high-performance, premium dark-mode framework designed for a workplace communication copilot. It blends the structural reliability of a fintech leader with the modern, approachable energy of a productivity tool. 

The aesthetic is **Modern Glassmorphism** with a **Corporate/Technical** foundation. It prioritizes high information density and functional clarity. The atmosphere is sophisticated and "pro-grade," utilizing deep botanical darks contrasted with neon-organic accents. Emojis are used purposefully as functional iconography to soften the technical edge and provide immediate visual cues for complex emotional states or message tones.

## Colors

The palette is anchored in a monochromatic "Deep Forest" spectrum. 
- **Primary Emerald (#10b981):** Used for primary actions, success states, and key brand moments.
- **Secondary Lime (#84cc16):** Used sparingly for high-impact accents, highlights, and toggle states.
- **Surface Strategy:** The background is a near-black green (#0a0f0b). Interactive surfaces use a translucent "Glass" layer to maintain depth without sacrificing the dark aesthetic.
- **Functional Accents:** While the core is green, an auxiliary purple is retained for specific AI-driven features (like the "Generate" action) to differentiate human-input areas from machine-generated outputs.

## Typography

This design system utilizes **Geist** for headlines and interface labels to provide a technical, monospaced-adjacent precision. **Inter** is used for body copy and generated text to ensure maximum readability during long-form message drafting.

The hierarchy is compact. By using slightly smaller base sizes (14px) with generous line heights, the system achieves high information density suitable for power users. All display type should feature tighter letter spacing for a premium, "locked-in" look.

## Layout & Spacing

The layout follows a **Fixed-Width Content** model on desktop, centered within the viewport. It utilizes a strict 4px baseline grid to maintain alignment. 

- **Density:** Spacing is intentionally tight (12px between related elements, 24px between major sections) to allow users to see multiple options and message variants without excessive scrolling.
- **Reflow:** On mobile, margins shrink to 16px and horizontal button groups (chips) transition to scrollable horizontal lists or stacked rows.
- **Safe Areas:** Interactive components maintain a minimum hit target of 32px in height, even in high-density layouts.

## Elevation & Depth

This design system replaces traditional drop-shadows with **Tonal Layering** and **Glowing Outlines**:

1.  **Level 0 (Base):** Deep Forest (#0a0f0b).
2.  **Level 1 (Card):** Surface-glass with a 1px solid border at 10% opacity.
3.  **Level 2 (Focus):** When an element is active or hovered, it gains a subtle outer glow using the Primary Emerald color at 20% opacity and a 4px blur.
4.  **Glassmorphism:** Use `backdrop-filter: blur(12px)` on modal overlays and floating toolbars to maintain context while focusing the user's attention.

## Shapes

The shape language is **Refined Rounded**. A 0.5rem (8px) base radius is applied to cards and inputs, providing a modern feel that isn't overly "bubbly." 

- **Standard Elements:** 8px (rounded-md).
- **Large Containers:** 16px (rounded-lg).
- **Interactive Chips:** Fully pill-shaped to distinguish them from structural cards.
- **Inner Elements:** Elements nested inside containers should have a radius 2px smaller than their parent to maintain visual nesting harmony.

## Components

### Buttons & Inputs
- **Primary Action:** Solid Emerald fill with white text. Apply a subtle top-light inner shadow for a tactile feel.
- **AI Action:** Vibrant purple gradient to denote "Generation" features.
- **Inputs:** Darker than the card background with a subtle inset shadow and 1px border. The border should animate to a Primary Emerald glow on focus.

### Selection Chips
- **Inactive:** Transparent with a muted gray border and an emoji prefix.
- **Active:** Emerald border with a subtle 5% background tint.
- **Variant Selection:** High-contrast background (Primary or Secondary) with bold Geist labels.

### Cards
- Cards must use the glassmorphic style. 
- Headers within cards use a bottom-border separator (1px, low opacity) instead of increased spacing to maintain density.

### Feedback Indicators
- **Success:** Emerald dot/glow.
- **Warning:** Amber (used sparingly).
- **Pro-Tips:** Use a distinct icon container with the Accent Purple and a Geist `label-bold` tag for "PRO TIP."