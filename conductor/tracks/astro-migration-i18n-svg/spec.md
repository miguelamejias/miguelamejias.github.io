# Spec — Track 01: Astro 5 Migration, i18n, SVG Blueprints & GitHub Actions

## Goal
Migrate `miguelamejias.github.io` from runtime-CDN static HTML to a fast, zero-bloat **Astro 5 SSG** site with compiled **Tailwind CSS v4**, self-hosted fonts, bespoke inline SVG technical schematics, native **EN/ES routing**, real verified content from `CV.md`, and automated **GitHub Actions** deployment.

## Acceptance Criteria
1. **Zero Runtime Bloat**:
   - No `cdn.tailwindcss.com`, `Material Symbols Outlined` font, unused `Space Grotesk`, or `lh3.googleusercontent.com/aida-public` URLs in `dist/`.
   - Fonts served locally via `@fontsource` (only weights needed: Archivo Black 400; Manrope 400/600/800; Fira Code 400/500).
   - KaTeX CSS loaded only on blog post pages that contain math syntax.
2. **Native Bilingual Routing (`Astro i18n`)**:
   - English routes at `/`, `/cv`, `/projects`, `/blog`, `/blog/[slug]`, `/contact`.
   - Spanish routes at `/es/`, `/es/cv`, `/es/projects`, `/es/blog`, `/es/blog/[slug]`, `/es/contact`.
   - Language switcher is a real `<a href>` linking to the exact equivalent route (including matching blog posts via `translationKey`).
   - Proper `hreflang="en"`, `hreflang="es"`, canonical URLs, and OpenGraph tags.
3. **Distinctive Identity & Real Data**:
   - Replace fake projects (`PROJECT_FORGE`, `NEURAL_INFRA`, unsourced `42%`) with real quantified deployments from `CV.md` (ENERTEC 3,500+ PCBs / 800 smart meters, SASOFTCO ISO/IEC 29110 Saab/Army simulation, GeckoCorp IoT/AI delivery, CIDT additive prototyping & MinCiencias).
   - Bespoke inline SVG diagrams (`BlueprintVisuals.astro`) and reserved portrait slot in the hero.
   - All 11 CV roles and categorized certifications directory with working category filter.
   - Working category filter on `/projects` and `/es/projects`.
4. **Content Collections Blog & Syndication**:
   - All 3 existing articles migrated to `src/content/blog/en/` and `src/content/blog/es/` with the two short stubs expanded into concise 4-section strategic essays.
   - Shiki syntax highlighting and KaTeX math compiled at build time.
   - Home page includes latest 3 localized blog articles.
   - Native `/rss.xml` and `/sitemap-index.xml` generated at build time.
5. **Motion & Accessibility (`emil-design-eng`)**:
   - No `transition-all`; custom `cubic-bezier(0.23, 1, 0.32, 1)` under 200ms; `:active` scale `0.97`; hover effects gated by `@media (hover: hover)`; `prefers-reduced-motion` respected.
   - Accessible mobile drawer with `aria-expanded` and Escape-to-close.
6. **CI/CD**:
   - `.github/workflows/deploy.yml` builds and deploys Astro output to GitHub Pages.
