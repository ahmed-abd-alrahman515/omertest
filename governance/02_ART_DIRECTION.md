# 02 — Visual system and art direction

## Creative thesis: The Final Grade
The website itself feels like the quiet frame around a finished commercial. It should communicate control of light, contrast and color, not mimic editing software. Combine dark film-screen atmosphere, editorial typography and precise grid. Distinguish with one signature interaction: authentic original-vs-final grade reveal. The approved dark reference is the anchor; the five newer concepts explore ways to foreground grading. Design an original, less compressed real web layout; do not squeeze the entire page into one screen just because mockups do.

## Palette (exact brand values)
| Token | Value | Usage |
|---|---|---|
| canvas | #000000 | default page background |
| text-primary | #FFFEF9 | headline/body high contrast |
| brand | #745843 | primary buttons, active states, small accents |
| white | #FFFFFF | selected high-contrast text/icons |
Use derived neutral/border/muted tokens only as justified; keep accent brown exact. Brown text on black should not be assumed accessible; test contrast, use warm-white text or accessible derived accent on dark. Normal text >=4.5:1; large text and meaningful UI boundaries >=3:1 where applicable. Preserve original media grading, not a global sepia filter. No unapproved additional brand hue. RGB scopes are media content, not brand colors.

## Typography and layout
- Contemporary sans-serif with strong display weights and calm readable body; propose one licensed, available font family and optional technical mono for tiny labels only. Verify source/licensing and loading; use next/font where appropriate. Do not use more than two families without reason.
- Desktop editorial grid 12 columns, max content width ~1440–1600px; fluid gutters ~24–80px. Mobile single-column, 16–24px gutters. Use spacing tokens and responsive clamp values; avoid arbitrary per-component tuning.
- Hero can occupy ~75–95svh on desktop if content remains clear. Mobile hero adapts naturally without clipping. Name prominent but not absurdly oversized; one H1. Use thin rules, restrained corner radius, aligned captions, generous section spacing.
- Use real still/approved reel, left text with carefully controlled overlay only if necessary for legibility. Avoid fake lens flares, neon, gradients as decoration, excessive blur, glassmorphism, random bento cards, animated particles, bouncing icons, oversize badges, generic marketing slogans and repetitive card UI.
- Work cards are media-first with title, factual role and a clear play/detail affordance. Use native aspect ratio when feasible; do not stretch or crop essential framing. Two projects can use staggered wide panels or a balanced editorial pair. No unnecessary filters with only two entries.
- Color section deserves an independent, generous section: one aligned comparison, short explanation, small selection of alternate real pairs if available. Do not render fake waveform controls; show a real breakdown only if original assets exist.
- About uses approved portrait or text-first fallback. Services use text/numbered editorial rows rather than bulky icon cards. Footer simple: contact, links, credits, CV if confirmed.

## Interaction language
Use subtle reveal/opacity and translate transitions ~150–350ms, optional clip reveal only if purposeful. Hero poster appears immediately; no intro loader. Project hover previews optional only if approved lightweight clips exist, never required to access info; touch users tap explicitly. No hijacked scroll, mandatory horizontal scroll or audio autoplay. Ensure visible focus, Escape close, proper focus restore for dialogs, reduced-motion preference. Buttons are real actions, links navigate; no inert decorative play controls.

## Design-skill process
Inspect available design skills and follow their instructions. Produce concise art-direction sheet with 1–2 alternative compositions, type scale, spacing, tokens, visual hierarchy, desktop/mobile wireframes. Use browser/design tools actually available to inspect output. If no tool exists, use local HTML/CSS previews after approval. Never claim a design tool or external reference was used if it wasn't. Maintain a design decision log and avoid copying reference layout, logos or images as finished assets.

## 2026-12-14 — Direction change: quiet luxury

The cinematic-spectacle direction is **withdrawn by the owner**. The oversized
display type, the full-height hero, the seven-scene entrance and the filmstrip
are gone. A new reference mockup is the primary and final visual target.

**The new brief in one line:** make it feel expensive without making it
complicated. Quality comes from typography, photography, spacing and precise
interactions — not from effects.

| | Before | Now |
|---|---|---|
| Hero heading | `clamp(3.75rem, 11.5vw, 13rem)` | `clamp(2.125rem, 1.15rem + 3.9vw, 4rem)` |
| Hero height | full viewport | 420–480px plate; Selected Work is one small scroll away |
| Typeface | Archivo | **DM Sans** |
| Entrance | seven GSAP scenes | one GSAP timeline under 900ms, hero only |
| Section reveals | varied | one 14px rise, everywhere, once |
| Work | filmstrip with perforations | a plain carousel of three cards |
| Color | comparison + a mixed-proportion gallery | three-column: intro / comparison / palette + looks |

**Typeface rationale.** DM Sans was chosen by rendered comparison, not
preference. The reference sets its hero as an upright line followed by a true
italic one. Manrope — the other close candidate, and the one the brief names
first — **ships no italic at all**, so it could not set that line without a
faked oblique. DM Sans has a real italic, a geometric skeleton with humanist
warmth, and a variable weight axis, so one download covers nav, body and
headings.

**Type scale** (all verified on screen, not just specified):
nav 13.5px · wordmark 17px · hero 34→64px · section 28→36px · body 15→17px ·
meta 12px · label 11px.

**Colour is unchanged.** #000000, #745843, #FFFEF9, #FFFFFF. The brand brown is
used more freely than before — it now fills buttons and marks the selected look
— which is safe because ink on #745843 measures **6.42:1**, comfortably AA for
body text. It remains a fill and border colour only; brown *type* on black uses
the derived `--color-brand-ink` (#a27b5d, 5.53:1).

## 2026-12-14 — Light mode

The owner asked for light mode, which lifts the "dark first; no light-mode
requirement unless approved" rule in `CLAUDE.md`. Approved here.

**No new colours.** It is the same four locked values re-cast: the cream
becomes the page and the black becomes the type.

| Token | Dark | Light | Light ratio on its canvas |
|---|---|---|---|
| canvas | `#000000` | `#FFFEF9` | — |
| ink (body) | `#FFFEF9` | `#15110D` | 18.60:1 |
| ink-max (headings) | `#FFFFFF` | `#000000` | 20.80:1 |
| brand | `#745843` | `#745843` | 6.46:1 |
| brand-ink (brown type) | `#A27B5D` | **`#745843`** | 6.46:1 |
| brand-ink-hi | `#BEA28E` | `#5E4735` | 8.56:1 |
| brand-hover (fill) | `#8A6B51` *lighter* | `#5E4735` *deeper* | — |
| ink-muted | `#B5AFA6` | `#5E5348` | 7.41:1 |
| ink-faint | `#8A847B` | `#6B5F52` | 6.15:1 |
| surface | `#0A0908` | `#FFFFFF` | — |
| hairline | `#241F1B` | `#E7E1D3` | — |
| hairline-strong | `#3A332D` | `#B9AA92` | — |

**One thing genuinely improves.** On black, `#745843` measures 3.22:1 and is
banned as text — brown type has to use a lightened stand-in. On cream it
measures **6.46:1**, so in light mode the brand brown *is* the type colour,
and the hero's italic second line is set in the real brand value for the
first time.

**Fills deepen on light, lighten on dark.** A hover state advances toward the
viewer; on cream that means darker, on black lighter. The same token name
moves in opposite directions, which is correct.

### Three tokens that do NOT flip

`--color-on-media`, `--color-on-media-muted`, `--color-on-media-faint` and
`--color-on-brand` are fixed cream in both themes.

A scrim over a photograph is dark in both themes — darkening a picture is how
its caption becomes readable, and that does not stop being true because the
page around it turned cream. Had these inks flipped with everything else,
every project title, every ORIGINAL/GRADED tag and the whole contact banner
would have turned black on a black scrim the moment someone chose light mode.
The brand fill is `#745843` in both themes, so its label is fixed for the
same reason.

**Photographs are never recoloured by the theme.** No filter, no blend mode,
no opacity change. The frame around the work changes; the work does not.

### Mechanics

A synchronous script in `<head>` sets `data-theme` before the first paint —
a stored choice wins, otherwise the operating system's setting decides — so
there is no flash of the wrong theme. The toggle's icon and its accessible
name are chosen by CSS from that attribute, not by React state, so the server
and the client render identical markup and there is nothing to hydrate. The
hidden label is `display: none`, which removes it from the accessibility tree,
so a screen reader hears exactly one name — and that name is the destination
("Switch to light mode"), because that is what pressing it does.

Colours cross-fade over 240ms, but only on a real press: the transition is
driven by an attribute the toggle sets and removes, so the first paint is
never animated, and reduced motion skips it entirely.

With JavaScript off no attribute is set and the page is dark, which is this
project's documented default.
