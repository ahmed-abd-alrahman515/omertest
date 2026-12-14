# 01 — Project charter and content governance

## Identity and positioning
Omar Taher, Cairo, Egypt. The CV states 5+ years across commercial production, branded content and social video; camera, lighting, pre-production, editing and color grading. The latest stakeholder direction and supplied Instagram screenshot establish **Commercial Colorist first**, alongside Video Producer and Cinematographer. Instagram bio references DaVinci Resolve, grades and tutorials; this is evidence of positioning, not approval to republish individual posts or launch a course business.

Target audiences: agencies, brands, production teams, filmmakers, prospective employers. Primary purpose: establish visual craft and trust, encourage viewing real work, and make contact easy. Do not turn the site into a studio/company, SaaS, ecommerce store, course platform or CV wall.

## Source-of-truth matrix
| Item | Status | Rule |
|---|---|---|
| Name, Cairo, 5+ years, general skillset | CV/handoff supported | Use accurate wording |
| Commercial Colorist priority | Latest stakeholder direction + profile screenshot | Lead in hierarchy |
| Free Fire multi-day production | CV/handoff documented | DOP; public title/credit/media/date to confirm |
| C4C rebrand from Mun Inc | CV/handoff documented | Director, Cinematographer, Editor; public credit/media/date to confirm |
| Newspeak Agency | CV | Multimedia Specialist, approximately 3 years |
| UDAN, Banana Advertising | CV | Additional agency experience; dates/titles unconfirmed |
| Tools | CV | DaVinci Resolve, Premiere Pro, After Effects; Sony full-frame, S-Log workflows |
| Instagram @omartaher.color | User screenshot | Candidate profile link, confirm before launch |
| Contact, LinkedIn, portfolio, CV | Source CV/handoff | Confirm publishable details and final PDF before launch |
| Project names beyond two, exact dates, duration, testimonials, awards, brand logos, numbers | Not supported | Do not publish; seek evidence |
| Actual before/after, portrait, showreel | Missing approval/assets | Keep private placeholders or omit public section |
| Language | Unconfirmed | English proposed for design; confirm before lock. Arabic/RTL only if requested |

## Proposed copy (draft, subject to approval)
Hero eyebrow: COMMERCIAL COLORIST / VIDEO PRODUCER / CINEMATOGRAPHER
H1: OMAR TAHER
Supporting line: Cinematic color. Purposeful production.
Intro: Cairo-based colorist and video producer working across commercial content, cinematography and post-production.
Primary CTA: View selected work (or Watch showreel if a real approved reel exists).
Secondary: Get in touch. CV link in About/contact.
Color grading: The color behind the story. Explain look development, shot consistency and finishing in plain language; do not promise unsupported delivery standards or formats.
About: based on the source handoff bio, reordered to emphasize color while retaining production experience. No invented style philosophy presented as a quotation.
Contact: Have a project in mind? Get in touch.

## Information architecture (proposed MVP)
- `/`: hero, selected work, color grading demonstration if approved pairs exist, services, about/experience, contact/footer.
- `/work/[slug]`: only approved publishable case studies; statically generated from content data.
- `/work` optional if project count warrants an index; with two projects, prefer the home section and detail pages. No empty routes or pointless filters.
- Services order: Color Grading & Editing; Cinematography & Video Production; Creative Planning & Pre-production. Separate descriptions without inventing responsibilities.
- No blog/resources/tutorials page unless asked. No contact form by default: verified mailto, tel and profile links satisfy frontend-only scope.

## Asset approval checklist
Owner must confirm titles, roles, media/public rights, hero reel/poster, exact project descriptions, any LOG/grade pairs, portrait, link targets and public CV. Record status in `06_ASSET_REGISTER.md`. The screenshot of Instagram is an internal visual/business reference; obtain original files, not cropped screenshots, for production display. Generated concepts contain placeholder scenes, inaccurate example credits/brand names and potentially fictional portraits: none constitute evidence or approved content.
