# Design System Specification: The Living Laboratory

This document defines the visual language and interaction principles for a design system that harmonizes ancient Ayurvedic wisdom with cutting-edge biotechnology. It is designed to feel like a high-end editorial journal—clean, intentional, and deeply rooted in the natural world.

## 1. Overview & Creative North Star: "The Digital Sanctuary"

The Creative North Star for this system is **"The Digital Sanctuary."** We are moving away from the rigid, sterile grids of traditional tech and toward a layout that breathes. The goal is to evoke the feeling of a peaceful morning in nature—where light is soft, and every element has a purpose.

To achieve this, we break the "template" look by using:
*   **Intentional Asymmetry:** Avoid perfectly centered blocks. Shift imagery or text slightly off-axis to mimic the organic growth found in nature.
*   **Editorial Scaling:** Use dramatic contrasts between `display-lg` typography and `body-md` text to create an authoritative, premium feel.
*   **Breathing Room:** White space (or rather, "Surface space") is a functional element, not a void. It represents the "Prana" (breath) of the interface.

---

## 2. Colors: Tonal Depth & Organic Vitality

The palette is a sophisticated blend of Earthy Greens (`primary`), Calming Teals (`secondary`), and Warm Wood Tones (`tertiary`).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Boundaries must be created through background color shifts. For example, a `surface-container-low` section should sit directly on a `surface` background. This creates a soft, modern transition rather than a hard, technical stop.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, like stacked sheets of fine handmade paper.
*   **Base:** `surface` (#fbfbe2) - The foundational "morning light" canvas.
*   **Level 1:** `surface-container-low` (#f5f5dc) - Used for secondary content areas.
*   **Level 2:** `surface-container` (#efefd7) - Used for primary cards or interactive zones.
*   **Level 3:** `surface-container-highest` (#e4e4cc) - Reserved for high-priority callouts or navigation overlays.

### The "Glass & Gradient" Rule
To add "soul" to the biotech elements, use **Glassmorphism**. Floating elements (like navigation bars or modals) should use a semi-transparent version of `surface` with a `backdrop-blur` of 20px. 
*   **Signature Texture:** Apply a soft radial gradient for hero sections: `primary` (#154212) transitioning into `primary-container` (#2d5a27) at a 45-degree angle to suggest deep forest canopy light.

---

## 3. Typography: The Harmony of Old and New

We utilize a dual-typeface system to represent the intersection of tradition and science.

*   **The Voice (Noto Serif):** Used for `display` and `headline` roles. This elegant serif represents the "Traditional Ayurveda" aspect. It is authoritative, timeless, and legible.
*   **The Engine (Manrope):** Used for `title`, `body`, and `label` roles. This clean, modern sans-serif represents the "Biotech" aspect. It provides high readability for complex data and instructions.

**Editorial Tip:** For `display-lg` headings, use a tighter letter-spacing (-0.02em) to give the headlines a custom, typeset appearance.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are too "tech." We achieve depth through **Ambient Light Physics**.

*   **The Layering Principle:** Instead of a shadow, place a `surface-container-lowest` card on a `surface-container` background. The subtle shift in hex code creates a "soft lift" that feels natural to the eye.
*   **Ambient Shadows:** If an element must float (e.g., a floating action button), use a shadow tinted with the `on-surface` color:
    *   *Shadow:* `0px 12px 32px rgba(27, 29, 14, 0.06)`
*   **The Ghost Border:** If accessibility requires a container boundary, use the `outline-variant` (#c2c9bb) at **15% opacity**. Never use a 100% opaque border.
*   **Glassmorphism:** Use `surface_variant` at 60% opacity with a blur to create a "Laboratory Glass" effect for overlays, blending the spiritual background with the biotech aesthetic.

---

## 5. Components

### Buttons
*   **Primary:** High-pill shape (`rounded-full`). Background: `primary` (#154212); Text: `on-primary` (#ffffff).
*   **Secondary:** Glass-style. Background: `secondary-container` at 40% opacity; Text: `on-secondary-container`.
*   **Tertiary (Wood Tone):** Text-only using `tertiary` (#642503) for a warm, grounded call to action.

### Cards & Lists
*   **Rule:** Forbid the use of divider lines. 
*   **Implementation:** Separate list items using 16px of vertical white space or a very subtle background shift to `surface-container-low` on hover. 
*   **Corners:** Use `rounded-xl` (1.5rem) for large containers to maintain the "soft corner" biotech feel.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a slightly darker surface (`surface-container-high`) with `rounded-md` corners. 
*   **Focus State:** A soft 2px outer glow using `secondary` at 30% opacity, rather than a hard border change.

### Signature Component: The "Biotech-Organic" Progress Gauge
*   A circular progress indicator for health metrics that uses a gradient of `primary` to `secondary`, housed in a `surface-variant` track with a subtle backdrop blur.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins (e.g., 8% left margin, 12% right margin) for editorial layouts.
*   **Do** incorporate subtle, low-opacity (5%) SVG patterns of lotus flowers or cellular structures in the background of `surface-container-lowest`.
*   **Do** use "Soft Motion." Transitions should be slightly slower (300ms-500ms) with a `cubic-bezier(0.4, 0, 0.2, 1)` easing to mimic natural movement.

### Don’t:
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#1b1d0e) to maintain the warm, organic tone.
*   **Don't** use standard Material Design "elevated" cards with heavy shadows. They break the serenity of the "Sanctuary" concept.
*   **Don't** use high-vibrancy "neon" greens. Stick to the earthy, muted tones defined in the palette to ensure the spiritual-natural balance.