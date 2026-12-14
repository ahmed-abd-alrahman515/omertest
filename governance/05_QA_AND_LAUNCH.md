# 05 — Acceptance, QA and launch gates

## Functional
- Navigation targets work; no dead CTAs, placeholder links, incorrect contact data, empty project routes or inaccessible dialogs.
- Public gallery contains only approved completed projects. Correct role and title on cards/details. Unknown date/duration/client credits omitted. Showreel control visible only when available. CV download points to approved file.
- Grade comparison keyboard/touch/mouse operable, aligned same frame, no layout shift; Before/After clearly labeled; no claim if assets are simulated. Dialog Escape, focus containment/restoration and media pause on close. Video failure has readable fallback.
- No APIs, DB, backend, fake contact form or unapproved network services added. Verify browser console/network as available.

## Visual & accessibility
- Inspect at widths 320, 375/390, 768, 1024, 1440 and 1920px; no accidental horizontal overflow, clipped heading or overlapping controls. Test touch, keyboard, and zoom to 200% for core flows.
- Meaningful semantic headings, landmarks, one H1, alt text, visible focus, labeled controls, native links/buttons, contrast WCAG 2.2 AA as target. Reduced-motion variant. Captions for spoken content where needed. Automated checks supplement manual review; don't claim certification.
- Compare screenshot with approved art direction: exact brand tokens, consistent typography/spacing, strong work-first hierarchy, no generic template decorations. Real media retains color intent.

## Performance targets (engineering goals, not measured claims)
- LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 field data when available. Prelaunch lab runs are indicative, not field guarantees.
- Proposed Lighthouse mobile performance >=90 with representative approved media, accessibility >=95, SEO >=95 on production-like build; log environment and results, avoid gaming score. If missed, identify actual causes/trade-offs.
- No initial video download or autoplay audio by default; only priority hero image when needed. Below-fold media lazy. Record transferred assets and client JS; investigate regressions rather than arbitrary architecture expansion. No heavy external widgets or unused packages.

## Verification evidence
- Run actual installed package scripts: typecheck (`tsc --noEmit` or repo equivalent), lint (configured ESLint script; don't assume `next lint` exists), build, tests if configured. Add focused deterministic tests for content filtering/slug validation, compare behavior and dialogs where supported. Browser smoke tests: home, project navigation, mobile menu, comparison, video, contact. Use available Playwright/browser skills if installed; report unavailable checks honestly.
- Verify production metadata/title/description/favicon/OG, robots and sitemap against confirmed URL. No draft/private content in public bundle or static assets. Check license/permission and responsive poster sizes.

## Public launch blockers
Real media rights/approval, credits/public title confirmation, contact and final CV confirmation, language decision, actual deployed URL and successful build/checks. If original/graded pairs unavailable, comparison omitted from launch and documented, not fabricated. If no approved showreel, use approved still or simple text hero and omit play CTA. User must approve deployment separately.
