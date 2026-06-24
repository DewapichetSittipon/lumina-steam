---
name: Vivid Momentum
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#464555'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#b90538'
  on-secondary: '#ffffff'
  secondary-container: '#dc2c4f'
  on-secondary-container: '#fffbff'
  tertiary: '#00505f'
  on-tertiary: '#ffffff'
  tertiary-container: '#006a7c'
  on-tertiary-container: '#93e8ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#ffb2b7'
  on-secondary-fixed: '#40000d'
  on-secondary-fixed-variant: '#92002a'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  grid-margin: 24px
  grid-gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is engineered for high-growth digital products that need to balance professional authority with energetic movement. The brand personality is optimistic, efficient, and direct. It targets a sophisticated audience that values clarity and modern aesthetics.

The style is **Modern Corporate with High-Contrast accents**. It utilizes generous whitespace and a "container-less" philosophy to create an airy, premium feel. Visual interest is driven by bold typography and vibrant color pops rather than heavy textures or decorative elements. The overall aesthetic should feel "expensive" yet accessible, using depth and motion to guide the user toward conversion actions.

## Colors

The palette is built on a foundation of **Deep Indigo** (#4F46E5) to establish trust and professional stability. To drive conversion and visual energy, we employ **Vibrant Coral** (#F43F5E) as the primary action color, ensuring CTA elements are impossible to miss. **Electric Cyan** (#06B6D4) is used sparingly for data visualization, success states, or subtle secondary highlights.

The neutral scale favors a cool-toned Slate, moving from a nearly black Ink (#0F172A) for typography to a clean, bright White for surfaces. This high-contrast approach ensures maximum legibility and a crisp, digital-first appearance.

## Typography

This design system uses a dual-font strategy to separate information hierarchy. **Plus Jakarta Sans** is used for all headlines and display text; its slightly wider proportions and modern geometric curves lend a friendly yet commanding presence. **Inter** is used for all body copy and functional labels to provide maximum readability across all screen densities.

Headlines should utilize tight letter-spacing and heavy weights (700-800) to create a strong visual "anchor" for sections. Body text should maintain a generous line height (1.5x - 1.6x) to facilitate scanning. Use the `label-lg` style for eyebrows or small caps navigation to add a layer of sophistication.

## Layout & Spacing

The layout is built on a **12-column fluid grid** for desktop and a **4-column grid** for mobile. The philosophy is "Air over Density"—sections are separated by large vertical gaps (120px+) to allow the user to focus on one value proposition at a time.

Internal component spacing follows a strict 8px base unit. Containers should use `stack-lg` for vertical separation of unrelated groups, and `stack-sm` for tight coupling (e.g., a headline and its descriptive subtext). All content should be centered within a maximum width of 1280px to maintain a comfortable reading line-length on ultra-wide monitors.

## Elevation & Depth

To maintain a clean, modern aesthetic, this design system avoids heavy shadows. Instead, it uses **Ambient Depth**.

1. **Level 0 (Base):** Pure white background.
2. **Level 1 (Cards/Floating):** Subtle, highly diffused shadows (Blur 20px, Spread 0, Opacity 4-6%) with a slight Y-offset.
3. **Level 2 (Interaction):** When hovering over buttons or cards, the shadow should slightly intensify and the element should lift by 2-4px.

Depth is also suggested through "Tonal Stacking," where subtle gray backgrounds (#F8FAFC) are used to distinguish secondary sections (like a logo bar or footer) from the primary white content areas.

## Shapes

The design system utilizes **Rounded (0.5rem)** corners as the standard for all UI elements. This radius provides a soft, approachable feel while maintaining the structural integrity of a professional tool.

Large-scale components like Hero image containers or Testimonial cards should use `rounded-xl` (1.5rem) to emphasize the "friendly" brand attribute. Input fields and small UI controls must remain at the standard `rounded` (0.5rem) to ensure they feel precise and functional.

## Components

### Buttons
Buttons are the primary conversion engine.
- **Primary:** Coral background, white text, bold weight. Use a subtle shadow that matches the coral hue to make it "glow" slightly.
- **Secondary:** Indigo outline or subtle gray background.
- **Shape:** Large radius (0.5rem) but never fully pill-shaped, ensuring they feel substantial.

### Cards
Cards should be used to group feature sets. Use a white background, the Level 1 elevation shadow, and `rounded-lg` corners. Avoid borders; use the shadow and generous internal padding (40px) to define the boundary.

### Input Fields
Inputs use a light gray stroke (1px) that turns Indigo on focus. Labels should use the `label-md` typography style and sit above the field.

### Chips/Badges
Use these for category tags or "New" labels. They should be semi-transparent versions of the accent colors (e.g., Cyan at 10% opacity) with high-contrast text.

### Hero Section
The Hero must utilize the `display-lg` typography. Ensure the primary CTA is at least 56px in height with a font weight of 700 to dominate the visual hierarchy.
