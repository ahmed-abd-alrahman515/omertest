# 06 — Asset register / approval tracking

Status labels: INTERNAL_REFERENCE | PENDING_OWNER_APPROVAL | APPROVED_PUBLIC | NOT_APPLICABLE. Update with asset path, owner, rights/credit confirmation, and date when actually known. Do not mark approved from mockups or visual similarity.

| Asset | Initial status | Notes |
|---|---|---|
| CV and developer handoff | INTERNAL_REFERENCE | Use factual content; verify final public CV separately |
| Approved-direction dark mockup | INTERNAL_REFERENCE | User liked art direction; not a public media asset |
| Instagram screenshot | INTERNAL_REFERENCE | Positioning reference; not source footage |
| Five newer generated design concepts | INTERNAL_REFERENCE | Illustrative scenes, labels, portraits, brands not verified |
| Hero still/reel/poster | PENDING_OWNER_APPROVAL | Source file and usage permission |
| Free Fire media + public title/role | PENDING_OWNER_APPROVAL | DOP documented; verify final credit |
| C4C media + public title/roles | PENDING_OWNER_APPROVAL | Director/Cinematographer/Editor documented |
| Original LOG/graded pairs | PENDING_OWNER_APPROVAL | Matching frame, original files, caption/rights |
| Portrait/logo | PENDING_OWNER_APPROVAL | No synthetic substitute for actual Omar |
| Contact/Instagram/LinkedIn | PENDING_OWNER_APPROVAL | Verify against owner and source |
| Final downloadable CV | PENDING_OWNER_APPROVAL | Confirm public sharing and correct content |
| Fonts, icons, OG image | PENDING_OWNER_APPROVAL | Verify licensing and design |

Keep private references outside `public/`. If sharing the repo publicly, exclude private source files and references (and check git status/history) before commit. Do not alter global ignore/config or remove existing files without permission. No external upload of private files without consent.

## 2026-12-14 — Mockup crops and licensed photography

`governance/MEDIA_MANIFEST.md` is the authoritative register. Summary:

| Asset class | Source | Status | Must be replaced by |
|---|---|---|---|
| Hero plate, contact banner | Crop from the approved mockup | MOCKUP_EXTRACT | Approved photographs of Omar's own setup |
| Project stills (3) | Unsplash | LICENSED_PLACEHOLDER | Approved stills or the finished films |
| Look pairs + thumbs (5×3) | Unsplash, graded here | LICENSED_PLACEHOLDER | Omar's own ungraded + graded frames of one shot |
| Hero slides (3 stills) | Mockup extract + Unsplash | MOCKUP_EXTRACT / LICENSED_PLACEHOLDER | Approved photographs of Omar's work and setup |
| Motion clips (4) + posters | Licensed stills, graded and moved here | LICENSED_PLACEHOLDER | Omar's approved edits, or the section is removed |
| Instagram / LinkedIn URLs | Owner screenshot + CV | PENDING_OWNER_APPROVAL | Live links in the hero and footer — confirm both before launch |
| Portrait | ABSENT BY DESIGN | — | A real photograph only. Never generated |
| CV download | ABSENT BY DESIGN | — | Updated PDF, cleared for publication |
| Showreel | ABSENT BY DESIGN | — | Approved reel. No play control exists anywhere until one arrives |
| Scheduling link | ABSENT BY DESIGN | — | Until one is approved, Book a Meeting opens mail |
| Email / Instagram / LinkedIn | CV | PENDING_OWNER_APPROVAL | Confirm each value **and the spelling of the email** |
| Font (DM Sans) | Google Fonts | OK | Open Font License, self-hosted at build time |

**Hard gate, unchanged:** the Color Stories comparison runs on licensed
photographs graded for demonstration and says so on screen under every look. If
no genuine original/graded pair of Omar's is supplied, the section is
**removed** before launch, not shipped with the demonstration.

**Credits are verbatim and unexpanded.** Free Fire carries Director of
Photography only; C4C carries Director, Cinematographer and Editor. The mockup
labels Free Fire "DOP & Colorist" — that colorist credit is **not** in any
source and is not used. The mockup's duration badges (1:00, 2:39) are likewise
undocumented and are not shown.
