---
name: High-Performance Technical System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e4beba'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#ab8986'
  outline-variant: '#5b403e'
  surface-tint: '#ffb3ad'
  primary: '#ffb3ad'
  on-primary: '#68000a'
  primary-container: '#ff5451'
  on-primary-container: '#5c0008'
  inverse-primary: '#b91a24'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c6c6c7'
  on-tertiary: '#2f3131'
  tertiary-container: '#909191'
  on-tertiary-container: '#282a2a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#410004'
  on-primary-fixed-variant: '#930013'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  container-max: 1440px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is engineered for high-velocity environments where precision and speed are paramount. The brand personality is intense, technical, and unapologetically bold, evoking the feeling of a high-end racing cockpit or a cutting-edge developer environment. 

The aesthetic blends **Modern Technical** with **Minimalism**, utilizing a dark-mode-first approach to maximize the impact of the vibrant red accents. The UI is designed to feel like a high-performance instrument—efficient, responsive, and clear. Visual weight is used strategically to guide the user through complex workflows without unnecessary decoration, relying on structural integrity and sharp typography to communicate authority.

Targeting power users and specialists, the system evokes a sense of "engineered intensity," where every pixel serves a functional purpose in a high-stakes, high-energy digital landscape.

## Colors

The palette is centered around a high-performance "Signal Red." This primary color is used exclusively for interactive elements, critical status indicators, and primary calls to action, ensuring maximum visual "pop" against the deep, obsidian backgrounds.

- **Primary Red (#ef4444):** The pulse of the system. Used for buttons, active states, and focus indicators.
- **Surface Neutrals:** A hierarchy of near-blacks and deep charcoals creates structural depth without introducing color noise.
- **High-Contrast White:** Reserved for primary text and icons to ensure legibility and a crisp, technical finish.

Interactive states should transition from the core red to a more vibrant `#ff2e2e` on hover, while disabled or inactive states should revert to muted grays to maintain the "engine-off" metaphor.

## Typography

The typography system leverages **Space Grotesk** for headlines to inject a geometric, futuristic character into the interface. For body and data-heavy content, **Geist** provides a clinical, developer-friendly clarity that ensures high legibility at small sizes.

- **Headlines:** Set with tight tracking and bold weights to command attention. 
- **Body:** Optimized for readability with a generous line height (1.6) to balance the intensity of the dark theme.
- **Labels:** Utilizing Geist’s precision, labels are often set in uppercase with slight tracking to denote technical metadata or categorization.
- **Data Display:** Numerical data and system outputs should utilize Geist’s monospaced-leaning qualities to align perfectly in tables and dashboards.

## Layout & Spacing

This design system employs a strict **8px grid system** for consistent spatial relationships. The layout is primarily a **fluid grid** that snaps to a fixed maximum width on large displays, ensuring content remains readable and accessible.

- **Desktop:** 12-column grid with 24px gutters. Large 40px margins allow the UI to feel expansive and premium.
- **Mobile:** 4-column grid with 16px margins. Vertical stacks prioritize high-density information.
- **Spacing Rhythm:** Use the `unit` (4px) as the base multiplier. Internal component padding typically follows an 8px or 12px increment, while section spacing scales to 32px or 64px to create clear visual "zones."

## Elevation & Depth

Depth in this system is conveyed through **Tonal Layers** and **Subtle Red Glows**, avoiding traditional heavy shadows in favor of a modern, "backlit" aesthetic.

- **Z-Axis Hierarchy:** Layers are created by shifting the background color. The base is `#0a0a0a`, while floating panels or cards use `#171717` or `#262626`.
- **Inner Borders:** High-performance components use a subtle 1px inner border (linear-gradient or low-opacity white) to define edges against the dark background.
- **Interactive Glow:** Active states (like a focused input or a clicked button) may utilize a soft, red ambient glow (`box-shadow: 0 0 15px rgba(239, 68, 68, 0.3)`) to simulate an illuminated hardware button.

## Shapes

The shape language is **Soft (Level 1)**, leaning into a technical and industrial aesthetic. Rounded corners are kept to a minimum (0.25rem / 4px) to maintain a sense of structural rigidity and "sharpened" precision.

- **Primary Elements:** 4px radius for buttons, inputs, and small cards.
- **Large Containers:** 8px (rounded-lg) for main content areas or modals.
- **Data Points:** Status indicators and small tags may use a 2px radius for a microscopic technical feel.

This slight rounding prevents the UI from feeling "brutal" while remaining far removed from the "softness" of consumer-grade social apps.

## Components

Components are the primary vehicle for the high-performance red identity.

- **Buttons:** 
  - *Primary:* Solid `#ef4444` background with white text. No gradient. 
  - *Secondary:* Transparent background with a 1px white border. Hover state triggers a red border and red text.
- **Inputs:** Dark background (`#171717`) with a subtle gray border. On focus, the border turns primary red with a 2px outer glow.
- **Chips & Tags:** Use a low-opacity red background (`rgba(239, 68, 68, 0.1)`) with primary red text for high-visibility status.
- **Progress Bars & Indicators:** Use the vibrant red to indicate active progress or "on" states. For errors, the primary red is used, as it already carries high-urgency signaling.
- **Cards:** Defined by subtle tonal shifts and sharp 4px corners. No heavy shadows; use a light 1px border (`rgba(255, 255, 255, 0.1)`) to separate them from the background.
- **Navigation:** Active links are marked with a vertical red "energy bar" to the left or bottom of the text.