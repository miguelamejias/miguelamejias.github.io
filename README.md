# miguelamejias.github.io

Personal portfolio, verified case-study archive, and bilingual strategic blog of **Miguel Ángel Mejía Sánchez** — Strategy Architect operating at the intersection of hardware, AI, software delivery, and business decisions.

Live at: [https://miguelamejias.github.io](https://miguelamejias.github.io)

## Architecture

Built with **Astro 5 (SSG)**, **Tailwind CSS v4**, self-hosted **`@fontsource` fonts**, custom inline **SVG technical blueprints**, and **native EN/ES i18n routing**:

| Route (EN) | Route (ES) | Description |
| :--- | :--- | :--- |
| `/` | `/es/` | Home — Strategy Architect landing page, diagnostic SVG diagram, featured deployments, latest insights |
| `/cv` | `/es/cv` | Curriculum Vitae — 11 real roles (2016–Present), metrics, education & filterable 65+ certifications matrix |
| `/projects` | `/es/projects` | Case Studies — Verified deployments with category filters |
| `/blog` | `/es/blog` | Strategic Thinking — Featured essay, article grid, native RSS & LinkedIn |
| `/blog/[slug]` | `/es/blog/[slug]` | Static Markdown articles (Shiki code + conditional KaTeX math) |
| `/contact` | `/es/contact` | Direct access, Villavicencio coordinates, Web3Forms / `mailto:` contact form |
| `/rss.xml` | — | Combined bilingual RSS feed |

## Spec-Driven Development (`conductor/`)

Project context, standards, and tracks are managed in [`conductor/index.md`](./conductor/index.md):
- `BRAND_GUIDELINES.md` — Brand voice, positioning, and "The Master Blueprint" palette
- `CV.md` — Source of truth for career trajectory, education, and credentials
- `.agent/skills/master-blueprint/SKILL.md` — Local Astro & design-system skill

Previous static HTML version is preserved under git tag `legacy-static-v1`.

## Local Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server (http://localhost:4321)
npm run check    # Sync Astro types and run TypeScript check (astro sync && tsc --noEmit)
npm run build    # Build production static site to dist/
npm run preview  # Preview production build locally
```

## Publishing a Blog Post (EN + ES)

1. Use the global Antigravity skill **`publish-portfolio-blog`** from any chat (*"publica esto en mi blog"*), or create linked Markdown files manually:
   - `src/content/blog/en/<slug>.md`
   - `src/content/blog/es/<slug>.md`
2. Ensure matching `translationKey: "<slug>"` and increment `ref_id`.
3. Run `npm run build` to verify schema, Shiki, and KaTeX output.
4. Commit and push to `main`. GitHub Actions builds and deploys automatically.

## Deployment & One-Time Setup

Deployment runs via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

- **GitHub Pages Source (one-time):** In GitHub → `Settings → Pages → Build and deployment → Source`, select **GitHub Actions**.
- **Optional Contact Form API:** Add repository variable `PUBLIC_WEB3FORMS_KEY` (`Settings → Secrets and variables → Actions → Variables`) to enable direct Web3Forms delivery. Without it, the contact form gracefully prepares a structured `mailto:` draft to `migueamejias.mams@gmail.com`.

## Contact

- Email: `migueamejias.mams@gmail.com`
- LinkedIn: [migueamejias-mams](https://www.linkedin.com/in/migueamejias-mams/)
- GitHub: [miguelamejias](https://github.com/miguelamejias)
