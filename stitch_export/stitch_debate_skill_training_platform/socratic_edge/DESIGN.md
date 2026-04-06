# Design System Document: The Intellectual Architect

## 1. Overview & Creative North Star
**Creative North Star: "The Modern Lyceum"**

This design system moves away from the cluttered, aggressive aesthetics of social media debating and toward the refined, structured atmosphere of a high-end academic institution. It is "The Modern Lyceum"—a digital space that feels like a quiet, sunlit library combined with a high-stakes courtroom. 

To break the "template" look, we employ **Intentional Asymmetry**. Navigation and content are not always centered; we use expansive white space to let arguments "breathe." Overlapping elements—such as a title card partially bleeding into a hero section—convey a sense of interconnected ideas. The goal is to move the user from a state of "scrolling" to a state of "study."

---

## 2. Colors: Tonal Authority
Our palette rejects the harshness of pure black and white. Instead, we use deep charcoals and refined blues to establish a foundation of logic and gravity.

### The Foundation
- **Primary & Surface:** We use `#000000` (Primary) sparingly for high-impact grounding. The background is `#f2fbfd`, a cool, intellectual white that prevents eye strain during long reading sessions.
- **Secondary (Intellectual Orange):** `#944a00`. This is our "Spark of Insight." Use it for CTAs and critical interactive moments.
- **Tertiary (Vibrant Teal):** `#289291` (via container). This represents "Fluidity of Argument." Use it for progress trackers, badges, and successful validations.

### The Rules of Engagement
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Definition must be achieved through background shifts. For example, a `surface-container-low` section should sit directly on a `surface` background to create a "silent" boundary.
*   **Surface Hierarchy & Nesting:** Treat the UI as physical layers.
    *   *Base:* `surface` (#f2fbfd)
    *   *Sectioning:* `surface-container-low` (#ecf5f7)
    *   *Interactive Cards:* `surface-container-lowest` (#ffffff)
*   **The "Glass & Gradient" Rule:** Use Glassmorphism for the "Debate Arena" HUD. Apply a semi-transparent `surface-variant` with a 12px backdrop-blur. 
*   **Signature Textures:** For Hero backgrounds, use a subtle linear gradient from `primary_container` (#101b30) to `primary` (#000000) at a 135-degree angle to create "The Void"—a space of deep focus.

---

## 3. Typography: Editorial Precision
We pair **Manrope** (Display/Headline) for its geometric authority with **Inter** (Body/Title) for its unmatched readability.

*   **Display (Manrope):** Massive, bold, and unapologetic. `display-lg` (3.5rem) should be used for debate topics or provocative questions, often with a slight negative letter-spacing (-0.02em).
*   **Headline (Manrope):** Used for section starts. `headline-sm` (1.5rem) provides a clear "Chapter Heading" feel.
*   **Title (Inter):** `title-lg` (1.375rem) is the workhorse for card titles and argument headers. It feels functional yet premium.
*   **Body (Inter):** `body-lg` (1rem) is for the core text. We prioritize line height (1.6) to ensure complex philosophical text is digestible.
*   **Label (Inter):** `label-md` (0.75rem) in `on_surface_variant` is used for metadata (e.g., "3 minutes ago", "Rebuttal").

---

## 4. Elevation & Depth: Tonal Layering
We do not use shadows to create "pop." We use tonal shifts to create "presence."

*   **The Layering Principle:** To lift a card, do not add a shadow. Instead, place a `surface-container-lowest` card (#ffffff) on a `surface-container` (#e6eff2) background. This creates a sophisticated, "paper-on-desk" aesthetic.
*   **Ambient Shadows:** If an element must float (like a FAB or a Tooltip), use a shadow color derived from `on_surface` at 5% opacity with a 30px blur. It should look like an aura, not a drop shadow.
*   **The "Ghost Border" Fallback:** For accessibility in form fields, use `outline_variant` at 20% opacity. It should be barely felt, only perceived.

---

## 5. Components: The Debate Toolkit

### Buttons
*   **Primary:** Fill with `primary` (#000000) or `secondary` (#944a00). Use `xl` (0.75rem) roundedness. No icons unless they are directional (arrows).
*   **Secondary:** No fill. A "Ghost Border" (outline_variant @ 20%) with `on_surface` text.
*   **Tertiary:** Text only in `secondary`, underlined only on hover.

### The "Argument" Card
*   **Style:** Forbid dividers. Use 24px of vertical padding to separate the claim from the evidence.
*   **Background:** Use `surface-container-low`.
*   **Accents:** A 4px vertical "accent bar" of `tertiary` on the left side to indicate a "Pro" argument, or `secondary` for "Con."

### The "Arena" HUD
*   **Style:** Glassmorphic containers. 
*   **Visuals:** Use `surface_variant` with 60% opacity and `backdrop-filter: blur(10px)`. This keeps the focus on the debate video/text behind the interface.

### Input Fields
*   **Style:** Minimalist. Only a bottom border (Ghost Border style). When focused, the border transitions to `primary` and thickens to 2px.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace the Grid-Break:** Allow images or pull-quotes to extend beyond the standard content column to create an editorial, high-end feel.
*   **Use Tonal Shifts:** Always check if you can define a space using a color step (e.g., Surface to Surface-Dim) before reaching for a line.
*   **Prioritize Hierarchy:** The debate resolution should always be the largest text on the screen (`display-sm`).

### Don’t:
*   **Don't use "Pure" Greys:** All neutrals must be tinted with the cool blue of the `surface` palette.
*   **Don't Over-round:** Stick to `DEFAULT` (0.25rem) for functional elements and `xl` (0.75rem) for large containers. Never use "pill" shapes for buttons unless it's a chip.
*   **Don't Use Center-Alignment for Long Text:** Logic is easier to follow when left-aligned. Keep center-alignment strictly for hero headlines.