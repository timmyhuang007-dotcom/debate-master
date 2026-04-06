```markdown
# Design System Specification: The Modern Lyceum

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Modern Lyceum."** 

We are not building a standard social media app; we are crafting a digital architecture for high-level discourse. This system rejects the cluttered, "boxed-in" aesthetic of legacy web platforms in favor of a high-end editorial experience. It draws inspiration from premium broadsheets and private debating clubs, blending the weight of tradition with the fluidity of modern technology.

To achieve this, the design system utilizes **intentional asymmetry** and **tonal depth**. We break the "template" look by allowing sophisticated serif typography to overlap content boundaries and by using white space not just as a gap, but as a structural element that guides the eye.

---

## 2. Colors: Authority & Intellect
Our palette is rooted in deep, authoritative blues and charcoals, punctuated by a vibrant "intellectual gold" that signifies progress and achievement.

### Color Palette (Material Design Tokens)
*   **Primary (Authority):** `#000666` (Primary) | `#1a237e` (Primary Container)
*   **Secondary (Context):** `#506169` (Secondary) | `#d1e2ec` (Secondary Container)
*   **Tertiary (Intellect/Gold):** `#705d00` (Tertiary) | `#c8a900` (Tertiary Container)
*   **Backgrounds:** `#f4faff` (Surface/Background) | `#ffffff` (Surface Container Lowest)

### The "No-Line" Rule
Standard UI relies on 1px borders to separate content. **In this system, 1px solid borders are prohibited for sectioning.** Boundaries must be defined through:
1.  **Background Color Shifts:** Use `surface-container-low` against a `surface` background to define a sidebar.
2.  **Vertical Space:** Use our Spacing Scale (specifically `8` to `16` tokens) to create clear, breathable content groups.

### Signature Textures & Glass
To move beyond "out-of-the-box" UI, use **Glassmorphism** for floating elements (e.g., a sticky navigation bar or a floating debate timer). Use `surface` colors at 70% opacity with a `12px` backdrop-blur. For Hero CTAs, apply a subtle linear gradient from `primary` to `primary_container` at a 135-degree angle to add "soul" and depth.

---

## 3. Typography: The Editorial Voice
We use a high-contrast typographic pairing to evoke the feeling of a prestigious debating society.

*   **Headlines (Newsreader):** A sophisticated serif. Used for `display` and `headline` scales. It provides the "academic" weight. Use `display-lg` (3.5rem) for hero statements to command attention.
*   **Interface (Manrope):** A clean, highly legible sans-serif. Used for `title`, `body`, and `label` scales. This ensures that even complex debate transcripts remain accessible.

**Hierarchy as Identity:** 
Headlines should use a tighter letter-spacing (-0.02em) to feel like a printed journal, while body text should maintain standard spacing for maximum readability during long-form reading sessions.

---

## 4. Elevation & Depth: Tonal Layering
We achieve hierarchy through "stacking" rather than traditional drop shadows.

*   **The Layering Principle:** Treat the UI as physical sheets of fine paper. 
    *   The base is `surface`.
    *   Main content cards reside on `surface-container-lowest` (#ffffff).
    *   Hover states or "elevated" cards shift to `surface-container-high`.
*   **Ambient Shadows:** If a floating element (like a modal) requires a shadow, use an extra-diffused "Ambient Shadow." 
    *   *Spec:* `0px 12px 32px rgba(17, 29, 35, 0.06)`. The shadow color is a tinted version of `on-surface`, never pure black.
*   **The "Ghost Border" Fallback:** If a container sits on a background of the same color, use a "Ghost Border": `outline-variant` (#c6c5d4) at 15% opacity.

---

## 5. Components: Modern Academic Primitives

### Cards & Lists
*   **Style:** No borders. Use `surface-container-lowest` for cards. 
*   **Spacing:** Use `spacing-6` (1.5rem) internal padding.
*   **List Items:** Forbid the use of divider lines. Separate list items using a `surface-variant` background on hover, or simply `spacing-4` of vertical gutter.

### Buttons
*   **Primary:** `primary` background with `on-primary` text. Use `rounded-md` (0.375rem).
*   **Tertiary (Action):** For "Join Debate" or "Submit," use `tertiary_container` with `on_tertiary_container` to highlight the intellectual spark.
*   **States:** On hover, shift background color by 10% brightness; do not add shadows.

### Status Badges (Membership Levels)
These should feel like prestigious medals, not flat labels.
*   **Silver:** `secondary_fixed` background with `on_secondary_fixed` text.
*   **Gold:** `tertiary_fixed` background with `on_tertiary_fixed` text.
*   **Platinum:** `surface_variant` background with a subtle 1px "Ghost Border."
*   **Diamond:** `primary_fixed` background with `on_primary_fixed` text and a subtle 5% white-to-transparent gradient overlay.

### Input Fields
*   **Style:** Minimalist. No bottom line or full box. Use a subtle `surface-container-highest` background fill with `rounded-sm`.
*   **Focus State:** A 2px `primary` bottom-border only.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts where the headline (Serif) hangs into the left margin.
*   **Do** use `tertiary` (Gold) sparingly—only for progress indicators and key "aha!" moments.
*   **Do** lean into white space. If a layout feels "full," it is likely wrong for this system.

### Don't
*   **Don't** use 100% opaque, high-contrast borders. It breaks the editorial flow.
*   **Don't** use standard "Material Design" blue. Stick strictly to the `primary` (#000666) for authority.
*   **Don't** use icons as the primary way to communicate. This is an intellectual platform; let the typography lead. Use icons only as subtle support for `labels`.

---

**Director's Final Note:** 
Always ask: *"Does this feel like a generic dashboard, or does it feel like a curated publication?"* If it feels like a dashboard, remove a line, increase your serif font size, and add more padding. Let the content breathe.```