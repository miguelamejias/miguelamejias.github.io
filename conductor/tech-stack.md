# Tech Stack

## Core Architecture
- **Framework**: Astro 5 (`output: 'static'`) — Zero runtime JS framework overhead by default.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite` (compiled and purged at build time into static CSS).
- **Fonts**: Self-hosted WOFF2 subsets via `@fontsource/archivo-black`, `@fontsource/manrope`, and `@fontsource/fira-code` (specific weights only).
- **Icons**: Inline SVG component (`src/components/Icon.astro`, zero external font download).
- **Diagrams**: Custom inline SVG blueprints (`src/components/BlueprintVisuals.astro`).

## Content & Blog Pipeline
- **Content Layer**: Astro 5 Content Collections (`src/content.config.ts`) using `glob()` loader over `src/content/blog/{en,es}/*.md`.
- **Syntax Highlighting**: Built-in Shiki (`one-dark-pro`) at build time.
- **Math Rendering**: `remark-math` + `rehype-katex` + `katex` CSS loaded conditionally on articles containing math expressions.
- **Syndication & SEO**: `@astrojs/rss` (`/rss.xml`) and `@astrojs/sitemap` (`/sitemap-index.xml`), plus canonical and `hreflang` meta tags.

## Forms & Interactivity
- Minimal vanilla JS islands inside Astro `<script>` tags for:
  - Accessible mobile navigation drawer
  - Certifications category filter (`/cv`)
  - Projects category filter (`/projects`)
  - Contact form submission (Web3Forms when `PUBLIC_WEB3FORMS_KEY` is set, automatic structured `mailto:` fallback otherwise) and clipboard copy buttons (email, RSS URL)

## Deployment & Tooling
- **Runtime**: Node.js 24 (local), Node.js 22+ (GitHub Actions runner)
- **Type Checking**: `astro sync && tsc --noEmit` + TypeScript (`astro/tsconfigs/strict`)
- **Hosting & CI/CD**: GitHub Pages via `.github/workflows/deploy.yml` (`withastro/action@v3`, `actions/deploy-pages@v4`)
- **External Integrations**: Optional `PUBLIC_WEB3FORMS_KEY` repository secret/variable for direct contact form delivery.
