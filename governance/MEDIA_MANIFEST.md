# Media manifest — development assets

**Status: every file listed here is TEMPORARY and must be removed before launch.**

None of it is Omar Taher's work. None of it is his studio, his clients, his
camera or his grading. It stands in for his approved media so the design can be
reviewed fully composed instead of against empty boxes.

- Optimised assets: `public/media/dev/` — **tracked in git since 2026-12-14**,
  so the hosted preview has something to show. Still temporary, still not
  Omar's work, still deleted before launch.
- Mockup crops: `public/media/demo/reference-crops/` — **git-ignored**
- Full-resolution photographic sources: `media-src/` — **git-ignored**
- Regenerate everything with `python scripts/prepare_media.py`

## Two sources, and why each is used where it is

### 1. Crops from the approved design reference

`reference/private/approved_reference_v2.webp` is the owner-approved design
mockup. The owner authorised cropping photographic regions out of it for local
preview, overriding the earlier blanket restriction. **These crops are
illustrative artwork, not photographs** — the reference is a rendered mockup, so
nothing in it depicts a real room, a real person or a real piece of equipment.

| File | Section | Source region | Native | Must be replaced by |
|---|---|---|---|---|
| `hero-suite.webp` | Hero plate | x 520–1092, y 62–366 | 572×304 | An approved photograph of Omar's own grading setup |
| `contact-suite.webp` | Contact banner | x 650–1382, y 898–1078 | 732×180 | As above |

Both are upscaled to their serving size (1300px and 1500px). They were compared
against the alternative at render size before being chosen, and they hold up:
the hero is sharp at its 710px column, and the banner's softness is the
mockup's own shallow depth of field rather than an upscaling artifact.

**The hero crop deliberately stops before the seated figure in the mockup.** On
a page headed OMAR TAHER, a person at the desk reads as a portrait of Omar — a
fabricated claim about a real human being. The crop keeps the grading
application with its colour wheels, the scopes on the second monitor, the lamp,
the plant and the desk, and stops short of the figure. The face visible *inside*
the monitor is footage being graded, which is the subject of the shot.

**Rejected, and why it is worth recording:** the licensed studio photograph
(Mark Cruz / Unsplash, a real 2600px photo) was graded warm to match the
mockup's amber mood and compared side by side at 710px. It stayed blue, it is a
bedroom rather than a grading suite, and it is dominated by a seated figure. The
mockup crop won on the evidence, not on preference.

### 2. Licensed photographs

Real photographs under the
[Unsplash License](https://unsplash.com/license): free for commercial and
non-commercial use, **no attribution required**, no permission needed. The
licence forbids selling the photographs without significant modification, and
compiling Unsplash images into a competing service. Neither applies here.

Attribution is recorded anyway — in this file, as a `credit` on each asset in
`src/content/*.ts`, and **on screen** — because provenance is not optional on
this project, and because it means a reviewer can see at a glance that no image
is being passed off as Omar's.

| File | Section | Photographer | Temp | Must be replaced by |
|---|---|---|:--:|---|
| `work-free-fire.webp` | Free Fire card | Jakob Owens | yes | Owner-approved still or the finished film |
| `work-c4c.webp` | C4C card | Huong Do | yes | Owner-approved still or the finished film |
| `work-brand-demo.webp` | "Brand Film (Demonstration)" card | Jahanzeb Ahsan | yes | Replace the whole card with real approved work, or remove it |
| `look-cinematic-original/-graded/-thumb` | Color Stories | Fabian Struwe | yes | Omar's own ungraded + graded frames of one shot |
| `look-commercial-original/-graded/-thumb` | Color Stories | Emilio Garcia | yes | As above |
| `look-natural-original/-graded/-thumb` | Color Stories | Felicia Varzari | yes | As above |
| `look-neon-original/-graded/-thumb` | Color Stories | Jahanzeb Ahsan | yes | As above |
| `look-product-original/-graded/-thumb` | Color Stories | Jakub Żerdzicki | yes | As above |
| `hero-set.webp` | Hero slide 3 | Jakob Owens | yes | An approved frame from one of Omar's productions |
| `hero-night.webp` | Hero slide 4 (graded here) | Huong Do | yes | As above |
| `reel-dunes.mp4` + poster | Hero slide 2 | Fabian Struwe | yes | Omar's approved footage |
| `reel-set.mp4` + poster | Stories in Motion | Huong Do | yes | As above |
| `reel-neon.mp4` + poster | Stories in Motion | Jahanzeb Ahsan | yes | As above |
| `reel-portrait.mp4` + poster | Stories in Motion (9:16) | Felicia Varzari | yes | As above |
| `about-gear.webp` | unused, kept for reference | Jakub Żerdzicki | yes | A real portrait of Omar, if he approves one |

### Two source files are deliberately unused

`media-src/look-camera.jpg` and `media-src/grade-source.jpg` have **no recorded
photographer**. Both were briefly wired into the hero slider during this pass
and were pulled back out: an asset whose provenance cannot be stated does not go
on the page, not even as a development placeholder. Either re-establish the
provenance or delete the files.

## The motion clips

`scripts/prepare_motion.py` writes four short H.264 files. Each is **one
licensed photograph from the table above**, graded with the same colour
operations as the comparison pairs, then given a slow camera move via ffmpeg's
`zoompan` and encoded at 30fps. There is no audio track.

**No stock video was downloaded for this build.** Every frame in every clip
traces to a licence already recorded in this file. They exist so the hero's
video slide, the showcase player, the dialog, the pause-on-leave behaviour and
the 9:16 layout could be built and verified against real files rather than grey
boxes. They are not footage, not edits, and not Omar's work; the page says so
wherever one appears, and `roles` is empty on every item in `content/videos.ts`.

**Project thumbnails could not be cropped from the mockup.** Each card in the
reference has a play control over the centre of the image and a title block
across its foot, both baked into the pixels. There is no clean region to take,
so licensed production photography is used instead — which is what §04 of the
brief directs when a clean crop cannot be extracted.

## The grade pairs

Each look is **one photograph written to disk twice**: the untouched frame, and
that same frame at the same crop and the same pixel dimensions put through real
colour operations in `scripts/prepare_media.py` — lift/gamma/gain in linear
light, a contrast S-curve pivoted on middle grey, a luma-weighted saturation
push, split-toning and a vignette. Because both derive from one source file,
the two frames register exactly at every width.

**No CSS filter imitates a grade anywhere on this site.** That would be
inventing work nobody did.

The swatch row under each look is the dominant colours read off the graded
frame's own pixels, written to `src/content/palettes.ts` by the same script. It
describes the picture above it; it is not decoration and not invented grading
values.

Two tuning passes are recorded in the script, both driven by looking at the
result on the page rather than at the numbers:

- The first pass ran saturation at 1.18–1.30 and contrast at 1.30. It turned a
  sunset into neon and made the extracted palette fluoresce. On a page built on
  restraint, a grade that announces itself is the wrong grade.
- The Commercial look was then too subtle to see at all, so it was pushed back
  up. A comparison nobody can see is not a demonstration of anything.

A night-street frame was tried as the Cinematic source and rejected by eye: it
is already a cool scene, so a cinematic shadow tint turned the whole plate navy
and the grade read as damage rather than as a look.

## Interface chrome may be brown. The photographs never are.

The brand accent colours borders, rules, active states and the selected look's
edge. It is never applied over a photograph. The site frames the artwork; it
does not recolour it.

## Before launch

1. Replace every row above with owner-approved media.
2. Delete `public/media/dev/`, `public/media/demo/` and `media-src/` — and
   remember that `public/media/dev/` is now in the repository's history, not
   only on disk.
3. Remove the on-screen placeholder labels, the credit lines and the
   "Demo" badges.
4. If no genuine original/graded pair is supplied, **remove the Color Stories
   comparison** rather than shipping the demonstration.
5. Remove the "Brand Film (Demonstration)" card, or replace it with real work.
