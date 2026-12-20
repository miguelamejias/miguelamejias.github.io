---
name: master-blueprint
description: Architecture, Astro 5 SSG + Tailwind v4 + i18n conventions, bespoke SVG blueprint system, and Content Collections blog rules for Miguel Ángel Mejía's portfolio (miguelamejias.github.io). Use whenever creating or modifying pages, components, CV/project data, or blog articles in this repository.
---

# The Master Blueprint — Astro Portfolio Skill

When working on `miguelamejias.github.io`, always follow these rules and consult `conductor/index.md` first:

## 1. Sources of Truth
- **SDD Hub**: `conductor/index.md`, `conductor/product.md`, `conductor/product-guidelines.md`, `conductor/tech-stack.md`, `conductor/workflow.md`.
- **Brand Voice & Positioning**: `BRAND_GUIDELINES.md`. Core thesis: *"Not a technology problem. A decision problem."*
- **Career & Credentials**: `CV.md`. Never fabricate roles, dates, degrees, or project metrics.
- **Stitch Reference**: Google Stitch project `7762919891715156633` ("The Master Blueprint").

## 2. Visual Identity & Motion Craft
- **Palette**: Background `#131313`, Surface containers `#0e0e0e`–`#353534`, Copper `#B7410E` (`primary-container`) / `#ffb59c` (`primary`), Neon `#B0D500` (`tertiary`) / `#caf300` (`tertiary-fixed`), Text `#E5E2E1` / `#e0c0b5`.
- **Self-Hosted Fonts (`@fontsource`)**: `Archivo Black` (400), `Manrope` (400/600/800), `Fira Code` (400/500). Never load Google Fonts CDN or `Material Symbols`.
- **Geometry**: `0px` border radius everywhere; every card/section displays a `Fira Code` identifier (`REF_001`, `SECTION_01 // ...`).
- **Icons & Visuals**: Use `src/components/Icon.astro` (inline SVGs) and `src/components/BlueprintVisuals.astro` (custom technical schematics). Never link temporary external AIDA/stock URLs.
- **Motion (`emil-design-eng`)**: Avoid `transition-all`. Use `cubic-bezier(0.23, 1, 0.32, 1)` under 200ms, `:active { transform: scale(0.97); }`, hover gated by `@media (hover: hover)`, and respect `prefers-reduced-motion`.

## 3. Technical Architecture (Astro 5 SSG)
- **Framework**: Astro 5 static output + Tailwind CSS v4 (`@tailwindcss/vite`).
- **i18n Routing**: English at `/` and Spanish at `/es/` (`prefixDefaultLocale: false`). Equivalent route pairs share `hreflang` and navbar `EN / ES` anchor links.
- **Blog (Content Collections)**: Linked bilingual Markdown files live in `src/content/blog/en/<slug>.md` and `src/content/blog/es/<slug>.md` with matching `translationKey`. Syntax highlighting uses Shiki (`one-dark-pro`); math uses `remark-math` + `rehype-katex` (CSS imported conditionally via `KatexStyles.astro`).
- **Quality Gate**: Run `npm run check` and `npm run build` before committing. Never push automatically without user confirmation.
