# 03 — Frontend architecture

## Stack and limits
Next.js 16 App Router + TypeScript strict + Tailwind CSS v4. Use compatible installed React and package versions, one existing package manager/lockfile. For greenfield setup verify exact Next 16/Tailwind v4 commands against actual local tooling/docs before installing; do not downgrade or blindly run latest. No backend or DB, admin, authentication, runtime API routes, server-side writes, external CMS or analytics by default. Build static-friendly read-only routes. Static export is optional, not assumed; decide based on hosting and Next Image optimization requirements. Prefer normal Next build on a compatible host, or configure static image strategy explicitly if export chosen. Do not confuse build-time data generation with a backend.

## Suggested structure (adapt to existing conventions)
```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    work/[slug]/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
  components/
    layout/      # header, footer, navigation
    sections/    # hero, selected work, color, services, about, contact
    work/        # project card, project media, case study
    color/       # compare slider, pair selector
    ui/          # small reusable primitives, only when warranted
  content/       # profile, projects, services, grade pairs
  lib/           # pure helpers, content validation if necessary
public/          # approved public assets only
```
Use `generateStaticParams` for case studies if routing implemented; follow Next 16 parameter types and metadata conventions after checking installed version. Server Components default; client boundaries only for interactive navigation, video controls/dialog, compare slider and optional lightweight motion. No global state for small local interactions. No generic abstraction framework, unnecessary shadcn dependency, heavy animation library or duplicated desktop/mobile components. Tailwind v4 CSS-first theme with semantic CSS variables, `@theme` as appropriate. Use native HTML/CSS motion first; add library only if approved interaction requires it and cost is justified.

## Content model (proposed)
- Profile: name, headline, bio, roles, location, contact links, CV asset, portrait, each with verified/approval status where relevant.
- Project: slug, title, factual roles, description, media (poster, approved video or provider URL, alt, aspect ratio), optional approved credits/date, publish status.
- GradePair: id, project association when verified, original image, graded image, same frame/dimensions, alt, caption, source approval, optional truthful look notes.
- Services: title, concise description, order.
Keep editable typed static content (TS data or JSON + validation if useful). No hardcoded business copy scattered in layout. Public views render only approved content; development preview may explicitly show `DEMO / PLACEHOLDER` without misleading. Prevent unapproved drafts in public build; exclude private sources and asset paths from sitemap and bundles. Do not put secrets in `NEXT_PUBLIC_*`.

## Media & delivery
Use real approved posters with responsive sizes and Next Image or equivalent static image strategy. Set intrinsic dimensions/aspect ratio. Avoid eager below-fold media. Use a poster first and lazy mount approved video/iframe on user action; native accessible controls or validated provider embed. No autoplay audio; optional muted decorative loop only if performance, reduced motion, data-saving and fallback are addressed. Video not bundled into JS; avoid massive local video assets in Git unless explicitly chosen. Use approved hosting (e.g. existing provider) after approval; no new service requirement. Use captions/transcripts when dialogue conveys meaning; accessible text alternative for visual-only content as practical.

## Security and privacy
Use verified safe URLs, safe external link behavior, avoid untrusted HTML and open redirects. No third-party trackers or cookies without approval. No form that pretends to send; use mailto/tel links or defer verified external form service and spam protection. Do not publish private reference files or unapproved PII. HTTPS at deployment. Check metadata, OG images and contact links; no invented domain. Sitemap/canonical depend on verified deployment URL.
