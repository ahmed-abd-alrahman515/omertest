# 04 — Delivery workflow and change control

## Phase 0 — Discovery (read-only)
Inspect current repository and local tooling: path, git status, Next/Tailwind/TS versions, dependencies, package scripts, existing routes, assets, applicable instructions and skills. Inventory skills with exact names and evidence; read relevant skill instructions. Read all governance and source files plus images. Identify mismatches and blockers. Do not change files, install packages, run destructive commands or deploy. Deliver: source-grounded understanding, assumptions/unknowns, proposed sitemap, proposed design, media inventory, interaction spec, component map, dependency choices, acceptance tests and milestone plan. Ask for one consolidated approval of design direction/scope before code.

## Phase 1 — Foundation
After approval: establish or adapt Next 16, strict TS, Tailwind v4, semantic tokens, fonts, responsive shell, basic metadata and content types. Preserve existing code unless needed. Set up scripts using actual repo conventions. Confirm actual dev/build/lint/typecheck commands. Minimal dependency set, document decisions. No full redesign outside scope.

## Phase 2 — Visual homepage
Implement approved hero, navigation, selected work, color section (only real pairs for public version), services, about/experience and contact. Development placeholders clearly marked and isolated; do not claim they are original media. Verify against desktop/mobile references with screenshots if browser available. Keep authentic imagery visible without brown overlays everywhere.

## Phase 3 — Interactivity and case studies
Implement approved project details, accessible reel player/modal, grade comparison slider (native range or equivalent semantics; keyboard, mouse, touch; both images aligned; independent label/value), optional pair selector, responsive nav. Only add horizontal gallery/hover motion if enough approved content and actual benefit. Keep client bundle lean. Validate invalid slugs, missing media, failed video, focus and reduced motion. No decorative sliders pretending to process actual color.

## Phase 4 — Quality and launch readiness
Run production build, typecheck, lint and appropriate tests. Validate responsive layouts and interactions in browser where available. Optimize large images/video. Verify accessibility, SEO, routes, metadata, approved project facts and links. Document remaining asset/owner decisions; launch only after approval. Do not commit/push/deploy without explicit permission.

## Reporting contract
Each phase: goal, changed files, decisions/trade-offs, commands and actual results, screenshots if produced, known issues, blockers, next action. Distinguish verified facts vs assumptions. Do not claim '100% complete' with unapproved assets or untested behavior. Keep `governance/07_DECISION_LOG.md` up to date; significant deviations need user approval; routine safe implementation choices can proceed inside scope.
