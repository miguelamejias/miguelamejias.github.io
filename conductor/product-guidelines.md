# Product Guidelines — Voice, Visual System & Motion Craft

## Brand Voice & Messaging
All copy must align with [BRAND_GUIDELINES.md](../BRAND_GUIDELINES.md):
- **Core Thesis**: *"Not a technology problem. A decision problem."* / *"No es un problema de tecnología. Es un problema de decisión."*
- **Traits**: Strategic, clear, direct, analytical, authoritative.
- **Avoid**: Generic AI marketing fluff, decorative filler, fabricated metrics, or unverified project names.
- **Bilingual Parity**: Every page and newly published blog article maintains equivalent EN (`/`) and ES (`/es/`) versions. Technical identifiers (`REF_001`, `SYS_001`, coordinates `4.1420° N, 73.6266° W`) remain consistent across languages.

## Design System — "The Master Blueprint"
Source reference: Google Stitch project `7762919891715156633`.

### Color Tokens
- Background / Surface: `#131313`
- Surface Containers: Lowest `#0e0e0e`, Low `#1c1b1b`, Default `#201f1f`, High `#2a2a2a`, Highest `#353534`
- Primary (Copper): `#B7410E` (`primary-container`) and `#ffb59c` (`primary`)
- Accent / Technical (Neon): `#B0D500` (`tertiary`) and `#caf300` (`tertiary-fixed`)
- Text: `#E5E2E1` (`on-surface`), `#e0c0b5` (`on-surface-variant`), `#ccc5be` (`secondary`), `#bbb4ac` (`on-secondary-container`)
- Outlines: `#a78a81` (`outline`), `#58423a` (`outline-variant`)

### Typography (Self-Hosted via `@fontsource`)
- Display / Headlines: `Archivo Black` (400, uppercase, tight tracking)
- Body: `Manrope` (400, 600, 800)
- Technical Metadata: `Fira Code` (400, 500, uppercase, wide tracking)

### Geometry & Visuals
- **0px border radius** on cards, buttons, inputs, and badges.
- **No external stock/AIDA imagery**: Use bespoke inline SVG technical schematics (`BlueprintVisuals.astro`) and a reserved portrait frame ready for a real photograph.
- **Inline SVG Icons**: `1.5px` industrial stroke via `Icon.astro` (never load the Material Symbols font).
- Every major section and card carries a `Fira Code` reference tag (`REF_001`, `SECTION_01 // ...`).

## Motion & Interaction Craft (`emil-design-eng`)
- Never use `transition-all`. Specify exact properties (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`).
- Use custom easing `--ease-out-ui: cubic-bezier(0.23, 1, 0.32, 1)` and keep UI transitions under `200ms`.
- Tactile button feedback: `:active { transform: scale(0.97); }`.
- Gate hover elevations/glows behind `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touch devices.
- Respect `@media (prefers-reduced-motion: reduce)` by removing transform-based motion while preserving color/opacity cues.
