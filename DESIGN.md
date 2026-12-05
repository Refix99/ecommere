---
name: Devforcode Ecommere
description: Premium E-commerce Script Landing Page
colors:
  primary: "#1A1A2E"
  bg-primary: "#FFFFFF"
  bg-secondary: "#F5F5F7"
  bg-card: "#F9F9FB"
  text-primary: "#1A1A2E"
  text-secondary: "#5A5A72"
  text-muted: "#9CA3AF"
  accent-secondary: "#3A3A52"
  border: "rgba(0, 0, 0, 0.07)"
typography:
  display:
    fontFamily: "Space Grotesk, Noto Sans Thai, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Noto Sans Thai, Space Grotesk, sans-serif"
    fontWeight: 400
rounded:
  md: "16px"
  lg: "32px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  card-glass:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
    rounded: "{rounded.md}"
---

# Design System: Devforcode Ecommere

## 1. Overview

**Creative North Star: "The Premium Authority"**

A meticulously crafted interface that exudes confidence, stability, and high value. The design relies on monochromatic restraint, sharp typography, and subtle tactile layering rather than loud colors to communicate its premium nature. Every element is designed to reassure brand owners and entrepreneurs that they are investing in a top-tier, reliable E-commerce solution. We explicitly reject cluttered, whimsical, or cheap-looking SaaS clichés.

**Key Characteristics:**
- Monochromatic dominance with stark, confident contrast
- Precise typography pairing (Space Grotesk + Noto Sans Thai)
- Tactile, layered surfaces that feel tangible and grounded

## 2. Colors

The palette is an exercise in monochromatic restraint, relying entirely on the contrast between crisp white and deep ink to create a premium feel.

### Primary
- **Executive Ink** (#1A1A2E): The core anchor of the brand. Used for primary text, major headings, active states, and dominant accents. It commands authority without shouting.

### Secondary
- **Muted Ink** (#3A3A52): Used for secondary accents and subtle hover states where Executive Ink would be too overwhelming.

### Neutral
- **Pure White** (#FFFFFF): The primary canvas. (`bg-primary`)
- **Gallery Gray** (#F5F5F7): A soft, tinted background used to separate sections without drawing attention. (`bg-secondary`)
- **Card Surface** (#F9F9FB): Slightly elevated from the canvas to provide a base for tactile layers. (`bg-card`)
- **Slate Text** (#5A5A72): Used for secondary body copy and descriptions. (`text-secondary`)
- **Muted Text** (#9CA3AF): Used for copyright, subtle metadata, and inactive elements. (`text-muted`)

### Named Rules
**The Executive Restraint Rule.** Never use bright, neon, or generic "tech" accent colors (like pure blue or purple). Trust the stark contrast of Executive Ink on White to carry the visual weight.

## 3. Typography

**Display Font:** Space Grotesk (with Noto Sans Thai)
**Body Font:** Noto Sans Thai (with Space Grotesk)

**Character:** A pairing of geometric modernism (Space Grotesk) with highly legible, clean Thai script (Noto Sans Thai). The result feels simultaneously cutting-edge and highly professional.

### Hierarchy
- **Display** (Bold, clamp/text-4xl to 5xl): Used strictly for section hero headings and major price points.
- **Headline** (Medium/Bold, text-2xl to 3xl): Used for card titles and sub-sections.
- **Body** (Regular/Medium, text-base): Used for all descriptive paragraphs and feature lists. Line length capped for comfortable reading.
- **Label** (Medium, text-sm): Used for tags, metadata, and bottom-bar links.

### Named Rules
**The Unified Voice Rule.** Always ensure Thai and English typography match in weight and intention. Do not mix serif fonts or playful scripts into this precise environment.

## 4. Elevation

The system is **Tactile & Layered**. While the canvas is clean and minimal, components possess subtle physical depth, ensuring the interface feels tangible and real.

### Shadow Vocabulary
- **Ambient Glow** (`box-shadow: 0 20px 40px -15px rgba(0,0,0,0.08)`): Used when hovering over premium cards (like Pricing) to lift them gently off the canvas.
- **Glass Effect** (`backdrop-filter: blur(20px)`): Used for floating overlays to provide depth without heavy drop shadows.

### Named Rules
**The Intentional Lift Rule.** Cards and elements rest gently on the surface with minimal border (`rgba(0, 0, 0, 0.07)`). They only lift and cast deep, soft shadows as a response to user intent (hover/focus).

## 5. Components

### Cards / Containers
- **Corner Style:** Smoothly rounded (`16px` for standard cards, up to `32px` or `2rem` for major premium containers).
- **Background:** `bg-card` (#F9F9FB) transitioning to Pure White on hover to signify activation.
- **Shadow Strategy:** Flat by default with a subtle 1px border. Lifts with Ambient Glow on hover.

### Glass Cards
- **Style:** Semi-transparent white (`rgba(255, 255, 255, 0.7)`) with a strong backdrop blur (`20px`).
- **Use Case:** Floating UI elements, showcases, or sticky navigation.

### Text Accents
- **Style:** Gradient-ready or solid Executive Ink (`#1A1A2E`) with strong font weight (`700`).

## 6. Do's and Don'ts

### Do:
- **Do** use Executive Ink (#1A1A2E) for primary actions and dominant headings.
- **Do** maintain a Tactile & Layered feel, utilizing soft ambient shadows on hover to create depth.
- **Do** ensure precise typographic hierarchy, clearly separating Display (Space Grotesk) from Body (Noto Sans Thai).

### Don't:
- **Don't** use cluttered, overwhelming dashboards or SaaS-cliché templates.
- **Don't** use cheap or "budget" feeling templates with generic bright colors (e.g., bright blue or neon purple).
- **Don't** use playful, whimsical, or sketchy aesthetics.
- **Don't** use `border-left` greater than 1px as a colored stripe on cards.
- **Don't** use gradient text combined with a gradient background.
