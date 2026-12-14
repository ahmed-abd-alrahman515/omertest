# Launch blockers

**Nothing on this page may go public until every item below is cleared.**

This list used to render at the foot of the landing page as a panel headed
"Development build — launch blockers". It was removed from the interface on
2026-12-14 at the owner's instruction: governance notes addressed to the build
are not part of a designed page, and a visitor was never their audience.

**Moving the list cleared none of it.** Every demonstration asset still carries
its own visible, context-specific disclosure on the page — the hero slider
names the source of whatever slide is on screen, the comparison names the
photographer under the frame, and every clip in the video section says it is a
demonstration — and those disclosures stay until the real media replaces them.

## Media

| # | Blocker | Clears when |
|---|---|---|
| 1 | The hero's first slide and the contact banner are crops from the approved design mockup — illustrative artwork, not photographs of Omar's studio | Omar supplies an approved photograph of his own setup |
| 2 | Hero slides 3 and 4, every project still, and all five Color Stories pairs are licensed stock (see `MEDIA_MANIFEST.md`) — none of it is Omar's work | Approved frames are supplied |
| 3 | The three clips in **Stories in Motion** are licensed photographs graded and given a camera move (`scripts/prepare_motion.py`). They are not footage, not edits and not Omar's work | Omar supplies approved edits, or the section is removed |
| 4 | Color Stories demonstrates grading on licensed photographs | Omar supplies his own original/graded pairs **of the same frames**. If none arrive, remove the section rather than ship the demonstration |
| 5 | "Brand Film (Demonstration)" is not a project — it has no client, no role and no year | It is replaced with real approved work, or removed |
| 6 | `public/media/dev/` is **committed to the repository and served by the hosted preview** (2026-12-14). `public/media/demo/` and `media-src/` remain untracked | The folder is deleted and the repository history is considered, after 1–5 are cleared |
| 7 | No approved portrait of Omar exists, so About is text-first | Omar supplies and approves a photograph |
| 8 | `media-src/look-camera.jpg` and `media-src/grade-source.jpg` have **no recorded photographer**. They are therefore used nowhere on the site | Provenance is re-established, or the files are deleted |

## Contact and identity

| # | Blocker | Clears when |
|---|---|---|
| 9 | The email address `0martaher0fficial@gmail.com` is live in the contact banner and the footer. It is taken from the CV; **the owner has not yet confirmed the address or its spelling for publication** | Omar confirms it |
| 10 | The Instagram and LinkedIn URLs in `src/content/social.ts` are live links in the hero and the footer, taken from the owner-supplied screenshot and the CV, and are **not yet confirmed for publication** | Omar confirms both |
| 11 | No TikTok, YouTube, Vimeo or Behance profile has been supplied, so none is shown | A URL is supplied, if one exists |
| 12 | "Book a Meeting" opens mail, because no approved scheduling link exists. The line under it says so | A booking URL is approved, or the label changes |
| 13 | Neither documented project carries a colorist credit, because no source attributes one to Omar | The owner confirms credits in writing |
| 14 | Project titles, roles, years and clients are unconfirmed for publication | The owner confirms each |

## Technical

| # | Blocker | Clears when |
|---|---|---|
| 15 | No deployment URL, so canonical, sitemap and Open Graph image are deferred and `robots` is set to `noindex` | A domain is confirmed |

## Decisions recorded in this pass (2026-12-14)

- **Live contact links.** Items 9 and 10 were previously handled by rendering
  unconfirmed values as plain text. The owner asked for clickable contact
  details in the footer and working social links in the hero, so they are now
  real links. The values are Omar's own, from his CV and his own Instagram;
  the build is `noindex` and undeployed; the confirmation requirement stands
  here rather than on the page.
- **No invented profiles.** TikTok, YouTube, Vimeo and Behance were requested
  as candidates. No URL exists for any of them, so none is shown — a guessed
  handle publishes a dead link under Omar's name.
- **Development media is now in the repository.** It was git-ignored, so the
  first deployment rendered empty frames. The folder is 6.3 MB of licensed
  stills, demonstration clips and mockup extracts — all of it already labelled
  on screen, all of it still temporary. Committing it made the hosted preview
  reviewable; it did **not** make any of it approved, and blocker 6 now also
  covers removing it from the repository.
- **No stock video was downloaded.** The clips are derived from photographs
  already licensed and already in the repository, so every frame traces to a
  licence already recorded in `MEDIA_MANIFEST.md`.
