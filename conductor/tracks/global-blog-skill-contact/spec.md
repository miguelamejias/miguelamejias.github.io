# Spec — Track 02: Global Blog Publishing Skill & Final Audit

## Goal
Enable publishing bilingual (`EN` + `ES`) blog articles from any Antigravity chat on demand via a global skill, finalize documentation (`README.md`), and run the complete verification gate across the built site.

## Acceptance Criteria
1. Global skill exists at `C:\Users\Michael Mejía S\.gemini\config\skills\publish-portfolio-blog\SKILL.md` with valid YAML frontmatter.
2. Skill enforces:
   - Reading `BRAND_GUIDELINES.md` for tone and voice.
   - Computing the next sequential `ref_id` from `src/content/blog/en/`.
   - Writing both `src/content/blog/en/<slug>.md` and `src/content/blog/es/<slug>.md` with matching `translationKey`.
   - Running `npm run build` to verify schema/Markdown/KaTeX.
   - Presenting a summary and asking explicit user confirmation before `git add`, `git commit`, and `git push origin main`.
3. `README.md` documents Astro 5 architecture, local dev commands, i18n routes, blog publishing workflow, optional `PUBLIC_WEB3FORMS_KEY`, and one-time GitHub Pages Settings switch.
4. Full build + zero-bloat audit passes with zero issues and commits are cleanly recorded locally.
