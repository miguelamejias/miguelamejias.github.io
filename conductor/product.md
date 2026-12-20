# Product Definition — Miguel Ángel Mejía Portfolio

## Summary
Personal portfolio, technical case-study archive, and bilingual strategic blog for **Miguel Ángel Mejía Sánchez** — Strategy Architect operating at the intersection of hardware, AI, software delivery, and business decisions.

Live URL: `https://miguelamejias.github.io`

## Problem Statement
The legacy static site relied on runtime CDNs (`cdn.tailwindcss.com`, full Material Symbols icon font, unused fonts, temporary Google AIDA image URLs) and contained placeholder case studies that diluted authority and hurt page load performance.

## Target Audience
- CTOs and VPs of Engineering
- Tech Leads and Architecture Managers
- Startup Founders
- Traditional enterprises executing digital transformation
- Decision-makers evaluating hardware/IoT/AI investments

## Core Capabilities
1. **Bilingual Native Routing (`EN` / `ES`)**: English at `/` and Spanish at `/es/` with proper `hreflang` tags and instant route-equivalent language switching.
2. **Verified Trajectory & Case Studies**: Real metrics from `CV.md` (11 roles 2016–Present, 65+ certifications with category filters, 4 real quantified project case studies with interactive category filters).
3. **Static Markdown Blog (Content Collections)**: Zero-client-JS reading experience with Shiki syntax highlighting, KaTeX math rendering, reading time, and native `/rss.xml` feed.
4. **Frictionless Multi-Chat Publishing**: Global Antigravity skill (`publish-portfolio-blog`) to draft and publish linked EN + ES articles from any conversation.
5. **Real Contact Channel**: Web3Forms integration (via optional `PUBLIC_WEB3FORMS_KEY`) with automatic structured `mailto:` fallback and one-click email copy.

## Success Metrics
- Zero runtime Tailwind CDN or temporary external image dependencies in `dist/`.
- Zero placeholder copy (`PROJECT_FORGE`, `NEURAL_INFRA`, unsourced stats).
- Full `astro check` and `astro build` pass with zero errors.
- Clean static output deployed automatically via GitHub Actions.
