# Workflow — Spec-Driven Development

## Core Cycle
**Context → Spec → Plan → Implement → Verify → Record**

1. Read `conductor/index.md` and the relevant track's `spec.md` and `plan.md` before changing code.
2. Keep `CV.md` and `BRAND_GUIDELINES.md` synchronized when personal data or positioning changes.
3. Implement incrementally inside the active track scope. Do not introduce unrequested dependencies or runtime CDNs.

## Language Conventions
- Technical artifacts (`conductor/`, `.agent/`, code, identifiers, comments, git commit messages) use **English**.
- User-facing site copy is maintained in both **English (`/`)** and **Spanish (`/es/`)**.

## Commit Conventions
Use Conventional Commits:
- `feat:` new feature or page
- `fix:` bug fix
- `content(blog):` new or updated blog article
- `docs:` documentation updates
- `chore:` tooling, specs, config, or snapshots

## Verification Gate (Before Marking Any Track Complete)
1. `npm run check` exits `0` with zero errors.
2. `npm run build` exits `0` and outputs all expected EN and ES routes in `dist/`.
3. Static audit confirms zero matches in `dist/` HTML for `cdn.tailwindcss.com`, `lh3.googleusercontent.com`, `Material+Symbols`, `Space+Grotesk`, `PROJECT_FORGE`, and `NEURAL_INFRA`.
4. Update the track's `plan.md` and `conductor/tracks.md`.
5. Never run `git push` automatically from agent workflows without explicit user confirmation.
