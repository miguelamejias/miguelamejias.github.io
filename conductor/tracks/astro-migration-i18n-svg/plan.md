# Plan — Track 01: Astro 5 Migration, i18n, SVG Blueprints & GitHub Actions

- `[x]` 1. Scaffold Astro 5, Tailwind v4, dependencies, `tsconfig.json`, `.gitignore`, `astro.config.mjs`, and `.github/workflows/deploy.yml`
- `[x]` 2. Create `src/styles/global.css` with `@fontsource` weights, Master Blueprint `@theme` tokens, motion rules, and `.prose-blueprint` styles
- `[x]` 3. Configure `src/content.config.ts` and author EN + ES blog posts (`hardware-and-ai`, `cost-of-misalignment`, `scaling-strategy`)
- `[x]` 4. Create typed bilingual data modules (`src/data/i18n.ts`, `src/data/cv.ts`, `src/data/projects.ts`)
- `[x]` 5. Build shared components (`Icon.astro`, `BlueprintVisuals.astro`, `Navbar.astro`, `Footer.astro`, `KatexStyles.astro`, `BaseLayout.astro`)
- `[x]` 6. Build views (`HomeView`, `CvView`, `ProjectsView`, `BlogView`, `PostView`, `ContactView`), localized pages (`/` and `/es/`), and `src/pages/rss.xml.js`
- `[x]` 7. Remove legacy root HTML/JS/posts files (preserved in tag `legacy-static-v1`)
- `[x]` 8. Run `npm run check`, `npm run build`, audit `dist/`, and commit Track 01
