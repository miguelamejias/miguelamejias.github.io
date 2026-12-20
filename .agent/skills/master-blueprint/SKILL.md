---
name: master-blueprint
description: Design system, static HTML/Tailwind architecture, shared components, and CSR Markdown blog rules for Miguel Ángel Mejía's portfolio (miguelamejias.github.io). Use whenever creating or modifying HTML pages, UI components, CV/project data, or blog articles in this repository.
---

# The Master Blueprint — Portfolio Architecture & Design Skill

When working on `miguelamejias.github.io`, always follow these architectural and visual rules:

## 1. Brand & Content Source of Truth
- **Brand Positioning & Voice**: Read `BRAND_GUIDELINES.md`. Core message: *"Not a technology problem. A decision problem."* Tone is strategic, direct, analytical, and authoritative.
- **Career, Skills & Education Data**: Read `CV.md`. Never use placeholder degrees, dates, or certifications; always reflect Miguel Ángel Mejía Sánchez's real trajectory (GeckoCorp Inc, ENERTEC Latinoamérica, SASOFTCO, Unillanos Electronic Engineering, Misión TIC 2022, Google Certifications, SFPC™, LSSWBPC, EF SET B2).

## 2. Visual Identity ("The Master Blueprint")
- **Colors**:
  - Background / Surface: `#131313`
  - Primary Accent (Copper): `#B7410E` (`primary-container`) / `#ffb59c` (`primary`)
  - Secondary Technical Accent (Neon): `#B0D500` (`tertiary`) / `#D4FF00`
  - Text: `#E5E2E1` (`on-background`) / `#e0c0b5` (`on-surface-variant`)
- **Typography**:
  - Headlines: `Archivo Black` (uppercase, `tracking-tighter`)
  - Body: `Manrope`
  - Technical labels/codes: `Fira Code` (uppercase, `tracking-widest`)
- **Geometry**:
  - `0px` border radius on all cards, buttons, and inputs.
  - Every card or section must display a `Fira Code` technical reference tag (e.g., `REF_001`, `SYST_02 // SKILLS`).

## 3. Technical Architecture
- **No Build Step**: Pure HTML5 + Tailwind CDN + Vanilla JS.
- **Unified Header & Footer (`components.js`)**:
  - Every HTML page must load `<script src="components.js" defer></script>`.
  - `components.js` renders the desktop navigation, mobile hamburger menu, and footer.
- **Blog System (`blog.html`, `post.html`, `posts/index.json`)**:
  - Articles live in `posts/*.md` with YAML frontmatter and are indexed in `posts/index.json`.
  - `post.html` renders Markdown via `Marked.js`, syntax highlighting via `Highlight.js`, and math formulas via `KaTeX`.
