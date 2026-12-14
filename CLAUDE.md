# CLAUDE.md — Omar Taher Portfolio

## Mission and scope
Build a premium, original, cinematic and minimal personal portfolio for Omar Taher. Position him as a **Commercial Colorist / Video Producer / Cinematographer**, in that order. Color grading is the differentiator; production remains important. This is a frontend-only project: Next.js 16 App Router, React as compatible with the installed Next version, TypeScript strict, Tailwind CSS v4. Do not introduce a backend, database, auth, admin, API routes, server actions for writes, or a paid service without explicit approval. Static prerendering and read-only Server Components are fine.

## Mandatory reading and precedence
Read this file, then every file under `governance/` in numeric order, `reference/private/Omar_Taher_Portfolio_Developer_Handoff.md`, the CV, and the reference images before implementation. Read `MASTER_PROMPT.md` for the workflow. User's explicit current instructions override older handoff copy only where they conflict; e.g. lead with colorist rather than cinematographer. The approved dark visual reference is the primary design anchor, not a pixel-copy mandate. Generated concepts are exploratory only. Content/credits must be grounded in the CV, handoff, or later explicit owner approval. If a source is contradictory or missing, record it; do not silently invent facts.

## Before writing code
- Inspect repository, git status, project structure, package scripts, lockfile, existing conventions, existing global/project instructions and installed skills. Never discard existing work.
- Discover available UI/UX, design, frontend, accessibility, animation, browser and testing skills/tools by actual inspection. Read and invoke relevant skills using their documented mechanisms. Do not claim a skill exists or was used without evidence; if unavailable, report the fallback. Do not install skills, modify global Claude config, or use paid/external tools without approval.
- Produce the Phase 0 discovery report and proposed desktop/mobile art direction. Wait for explicit approval to implement. This is the only initial blocking design gate; subsequent work follows the approved plan unless scope/major design decisions change.

## Non-negotiable rules
1. Preserve exact brand colors: #000000, #FFFEF9, #745843, #FFFFFF. Semantic tokens, not scattered literals. Dark first; no light-mode requirement unless approved.
2. Film imagery and authentic grades lead; no generic SaaS template, AI-looking visual clutter, invented portrait, fake credits or client logos. Reference images NEVER become actual project media.
3. Start with two documented projects only: Free Fire (Director of Photography), C4C Rebranding Commercial (Director, Cinematographer, Editor). Final credits and public media require owner confirmation. No implied colorist credit on either project without evidence.
4. No fake LOG/graded comparison. Use genuine aligned pairs approved by Omar. If missing, hide public comparison or label a private development demo clearly.
5. Keep components cohesive, content data separate, browser JS minimal, interactions keyboard/touch accessible, reduced-motion respected. No scroll hijacking, autoplay audio, animation blocking navigation, fake buttons, or forced cursor replacement.
6. No unverified deployment, commits/pushes, secrets exposure or destructive changes. Keep source CV/Instagram screenshot/design references outside `public/`. Only approved publishable assets go to public/ or approved hosting. Do not send private materials to external services without approval.
7. Verify each phase with actual checks and report evidence, limitations, pending assets and deviations. Never call a build/test successful unless it ran successfully.

## Definition of done
All applicable acceptance criteria in `governance/05_QA_AND_LAUNCH.md` pass or have documented exceptions accepted by the user. Missing media/credits/contact/language approvals remain explicit blockers to public launch, not excuses to invent content.
