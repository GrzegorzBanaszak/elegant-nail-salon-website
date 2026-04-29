---
name: Luminous Beauty
colors:
  surface: '#fff8f4'
  surface-dim: '#dfd9d5'
  surface-bright: '#fff8f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f2ee'
  surface-container: '#f3ede9'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e8e1dd'
  on-surface: '#1e1b19'
  on-surface-variant: '#50453b'
  inverse-surface: '#33302d'
  inverse-on-surface: '#f6efeb'
  outline: '#82756a'
  outline-variant: '#d4c4b7'
  surface-tint: '#7d562d'
  primary: '#7d562d'
  on-primary: '#ffffff'
  primary-container: '#d4a373'
  on-primary-container: '#5b3912'
  inverse-primary: '#f0bd8b'
  secondary: '#874e58'
  on-secondary: '#ffffff'
  secondary-container: '#ffb6c1'
  on-secondary-container: '#7b444e'
  tertiary: '#7c535c'
  on-tertiary: '#ffffff'
  tertiary-container: '#d1a0aa'
  on-tertiary-container: '#5a363e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcbd'
  primary-fixed-dim: '#f0bd8b'
  on-primary-fixed: '#2c1600'
  on-primary-fixed-variant: '#623f18'
  secondary-fixed: '#ffd9de'
  secondary-fixed-dim: '#fcb3be'
  on-secondary-fixed: '#360c17'
  on-secondary-fixed-variant: '#6b3741'
  tertiary-fixed: '#ffd9df'
  tertiary-fixed-dim: '#edb9c3'
  on-tertiary-fixed: '#30121a'
  on-tertiary-fixed-variant: '#613c45'
  background: '#fff8f4'
  on-background: '#1e1b19'
  surface-variant: '#e8e1dd'
typography:
  h1:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Noto Serif
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.3'
  h3:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-padding: 80px
---

## Brand & Style
This design system embodies a "Soft Premium" aesthetic, blending modern minimalism with a warm, feminine touch. The brand personality is approachable yet aspirational, targeting a clientele that values self-care as a luxury ritual. The UI should evoke a sense of calm, cleanliness, and high-end hospitality.

The design style utilizes **Minimalism** with a **Tactile** influence. It relies on generous whitespace, a restricted palette of warm neutrals, and organic shapes. The interface should feel like a high-end editorial magazine—spacious, intentional, and quiet. Interaction states are gentle, prioritizing smooth transitions over abrupt changes.

## Colors
The palette is rooted in human skin tones and natural salon materials. 
- **Primary (Nude/Tan):** Used for structural elements and key actions to maintain a grounded, earthy feel.
- **Secondary & Tertiary (Blush Pinks):** Reserved for highlights, soft decorative elements, and success states.
- **Neutrals (Beige/Cream/White):** Form the backbone of the UI, creating a layered, "tonal" look rather than a stark white environment.
- **Gold Accents:** Used sparingly for premium cues, such as thin borders, icons, or high-level call-to-actions. 
- **Text:** A deep charcoal-brown is used instead of pure black to maintain the softness of the palette.

## Typography
The typographic pairing is designed to balance tradition and modernity. **Noto Serif** provides the sophisticated, editorial "voice" for headings, conveying expertise and heritage. **Plus Jakarta Sans** is used for all functional text; its soft, rounded terminals complement the feminine aesthetic while ensuring high readability on mobile devices. 

Avoid using bold weights for the serif headings; instead, rely on scale and the natural elegance of the letterforms. Use the "label-caps" style for small category headers or buttons to add a sense of structured refinement.

## Layout & Spacing
This design system uses a **Fixed Grid** model for desktop and a fluid model for mobile. Large-scale section padding (80px+) is encouraged to give imagery and text room to "breathe," mimicking the physical space of a luxury salon.

Rhythm is based on an 8px square grid. Elements should be grouped with tighter spacing (8px, 16px) while distinct sections should be separated by significantly larger gaps (48px, 64px, 80px) to prevent the UI from feeling cluttered. Content containers should have soft, generous internal padding to maintain the "airy" feel.

## Elevation & Depth
Depth is created through **Ambient Shadows** and **Tonal Layers** rather than heavy drop shadows. 

Shadows should be extremely diffused, using the primary or secondary color as a tint (e.g., a shadow with 5% opacity of `#D4A373` rather than black). This creates a "glow" effect where cards appear to be softly floating on a surface of light. 

Backgrounds often use a "Cream-on-White" layering technique where the main background is `bg_cream_hex` and elevated cards are pure white, separated by a 1px border in a slightly darker beige or gold.

## Shapes
The shape language is organic and inviting. A consistent **Rounded (0.5rem)** radius is the standard for most components. However, for large containers and featured imagery, `rounded-xl` (1.5rem) should be used to emphasize softness. 

Avoid sharp corners entirely. If a "pill" shape is used for buttons or tags, it should be fully rounded. Accent shapes—such as decorative backgrounds—may use asymmetrical organic curves to mimic hand-drawn or natural forms.

## Components
- **Buttons:** Primary buttons use a solid Nude/Tan fill with white or deep brown text. Secondary buttons are "Ghost" style with a 1px Gold border. All buttons have a high horizontal padding (24px+) to feel substantial.
- **Input Fields:** Use a subtle Cream background with a 1px Beige border. On focus, the border transitions to Gold. Labels use the `label-caps` style for a premium feel.
- **Cards:** Cards should have no visible border or a very faint Nude border. They rely on the "glow" shadow described in Elevation. Imagery within cards should always have the standard 1rem corner radius.
- **Chips/Tags:** Small, pill-shaped elements with Tertiary (Blush) backgrounds and slightly darker text for status or categories.
- **Booking Calendar:** A custom component with high-contrast dates. Selected states use a Blush Pink circle, and unavailable states are softly dimmed in Beige.
- **Image Frames:** Incorporate thin Gold borders or "floating" captions to highlight high-quality salon photography.