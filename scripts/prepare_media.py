"""
Development media for the Omar Taher landing page.

Two sources, each used where it is honestly the better one:

1. `reference/private/approved_reference_v2.webp` — the owner-approved design
   mockup. The owner explicitly authorised cropping photographic regions out of
   it for local preview. Those crops are AI-generated mockup illustration, NOT
   photographs of Omar, his studio or his clients.

2. `media-src/*.jpg` — real photographs licensed under the Unsplash License.

Nothing here is Omar's work. Everything is listed in
`governance/MEDIA_MANIFEST.md` and must be deleted before launch.

The hero crop deliberately stops before the seated figure in the mockup. On a
page headed OMAR TAHER a human figure at the desk reads as a portrait of Omar,
which would be a fabricated claim about a real person. The person visible
*inside* the monitor is footage being graded, which is what the shot is about.

The three look pairs are one photograph written twice: the untouched frame, and
that same frame through real colour operations in linear light. Same crop, same
dimensions, so the wipe registers exactly. No CSS filter imitates a grade
anywhere on the site.

Run:  python scripts/prepare_media.py
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "media-src"
REF = ROOT / "reference/private/approved_reference_v2.webp"
OUT = ROOT / "public/media/dev"
CROPS = ROOT / "public/media/demo/reference-crops"
OUT.mkdir(parents=True, exist_ok=True)
CROPS.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------- colour maths

def _to_linear(a: np.ndarray) -> np.ndarray:
    return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)


def _to_srgb(a: np.ndarray) -> np.ndarray:
    return np.where(a <= 0.0031308, a * 12.92, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - 0.055)


LUMA = np.array([0.2126, 0.7152, 0.0722])

# Each look is a complete grade, not a filter: lift/gamma/gain in linear light,
# an S-curve pivoted on middle grey, luma-weighted saturation, split-toning and
# a vignette. The numbers are what makes one look different from another.
LOOKS = {
    # All three are deliberately restrained. An earlier pass ran saturation at
    # 1.18-1.30 and contrast at 1.30, which turned a sunset into neon and made
    # the extracted palette fluoresce. On a page built on restraint, a grade
    # that announces itself is the wrong grade.
    "cinematic": dict(
        lift=[-0.010, -0.004, 0.012], gain=[1.05, 1.00, 0.95], gamma=[0.97, 1.00, 1.03],
        contrast=1.15, sat=0.94, shadow=[-0.012, 0.002, 0.022], high=[0.018, 0.006, -0.014],
        vignette=0.16,
    ),
    # Pushed up after looking at it on the page: at sat 1.10 / contrast 1.09
    # the wipe was almost invisible, and a comparison nobody can see is not a
    # demonstration of anything.
    "commercial": dict(
        lift=[0.004, 0.005, 0.006], gain=[1.07, 1.05, 1.02], gamma=[1.03, 1.02, 1.00],
        contrast=1.18, sat=1.26, shadow=[0.000, 0.006, 0.012], high=[0.016, 0.010, -0.004],
        vignette=0.05,
    ),
    "natural": dict(
        lift=[0.002, 0.002, 0.003], gain=[1.03, 1.01, 0.99], gamma=[0.99, 1.00, 1.01],
        contrast=1.08, sat=1.04, shadow=[-0.004, 0.002, 0.008], high=[0.010, 0.005, -0.004],
        vignette=0.07,
    ),
    # Added for the six-example gallery. Same restraint as the first three:
    # each one is a look the source frame could plausibly be finished with,
    # not a filter that announces itself.
    #
    # Neon: the frame is already saturated, so saturation comes DOWN and the
    # separation is made with contrast and a cool shadow instead. Pushing
    # saturation here clipped the reds into flat magenta - the same failure
    # recorded against the night-street frame above.
    "neon": dict(
        lift=[-0.014, -0.006, 0.010], gain=[1.02, 0.99, 0.97], gamma=[0.95, 0.98, 1.02],
        contrast=1.22, sat=0.90, shadow=[-0.016, -0.002, 0.026], high=[0.020, 0.004, -0.010],
        vignette=0.22,
    ),
    # Product: the job is a clean, neutral, slightly brighter frame. Almost no
    # tint - a product shot that drifts warm or cool reads as a mistake.
    "product": dict(
        lift=[0.006, 0.006, 0.007], gain=[1.06, 1.05, 1.04], gamma=[1.02, 1.02, 1.02],
        contrast=1.14, sat=1.10, shadow=[0.002, 0.004, 0.006], high=[0.006, 0.006, 0.004],
        vignette=0.04,
    ),
    # Interior: warm tungsten held warm, shadows cooled a little so the room
    # has depth rather than one amber cast end to end.
    "interior": dict(
        lift=[-0.006, -0.002, 0.008], gain=[1.07, 1.02, 0.96], gamma=[0.98, 1.00, 1.02],
        contrast=1.16, sat=1.02, shadow=[-0.010, 0.000, 0.018], high=[0.022, 0.010, -0.012],
        vignette=0.14,
    ),
}


def grade(im: Image.Image, look: str) -> Image.Image:
    p = LOOKS[look]
    a = _to_linear(np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0)

    a = a * np.array(p["gain"], np.float32) + np.array(p["lift"], np.float32)
    a = np.clip(a, 1e-6, None) ** (1.0 / np.array(p["gamma"], np.float32))

    pivot = 0.18
    a = pivot * np.clip(a / pivot, 1e-6, None) ** p["contrast"]

    y = (a * LUMA).sum(-1, keepdims=True)
    a = y + (a - y) * p["sat"]

    w = np.clip(y / 0.5, 0, 1)
    a += np.array(p["shadow"], np.float32) * (1 - w) + np.array(p["high"], np.float32) * w

    if p["vignette"]:
        h, wd = a.shape[:2]
        yy, xx = np.mgrid[0:h, 0:wd]
        r = np.sqrt(((xx / wd - .5) * 2) ** 2 + ((yy / h - .5) * 2) ** 2) / 1.414
        a *= (1 - p["vignette"] * np.clip((r - .55) / .45, 0, 1) ** 2)[..., None]

    return Image.fromarray((np.clip(_to_srgb(np.clip(a, 0, None)), 0, 1) * 255).round().astype(np.uint8))


def palette(im: Image.Image, n: int = 5) -> list[str]:
    """The dominant colours actually present in the graded frame."""
    small = im.convert("RGB").resize((160, 160))
    q = small.quantize(colors=n * 3, method=Image.MEDIANCUT).convert("RGB")
    counts = sorted(q.getcolors(40000), key=lambda c: -c[0])[: n * 3]
    picked: list[tuple[int, int, int]] = []
    for _, rgb in counts:
        if all(max(abs(a - b) for a, b in zip(rgb, p)) > 26 for p in picked):
            picked.append(rgb)
        if len(picked) == n:
            break
    while len(picked) < n:
        picked.append(counts[len(picked)][1])
    picked.sort(key=lambda c: sum(x * w for x, w in zip(c, LUMA)))
    return ["#%02x%02x%02x" % c for c in picked]


# ---------------------------------------------------------------------- output

def crop_to(im: Image.Image, aspect: float, ax: float = .5, ay: float = .5) -> Image.Image:
    w, h = im.size
    if w / h > aspect:
        nw = round(h * aspect)
        x = round((w - nw) * ax)
        return im.crop((x, 0, x + nw, h))
    nh = round(w / aspect)
    y = round((h - nh) * ay)
    return im.crop((0, y, w, y + nh))


def save(im: Image.Image, name: str, width: int, aspect: float, ax=.5, ay=.5, q=86) -> None:
    out = crop_to(im, aspect, ax, ay).resize((width, round(width / aspect)), Image.LANCZOS)
    out.save(OUT / f"{name}.webp", "WEBP", quality=q, method=6)
    kb = (OUT / f"{name}.webp").stat().st_size // 1024
    print(f"  {name+'.webp':28} {out.width:>5}x{out.height:<5} {kb:>4} KB")


def main() -> None:
    """Write every development asset. Importing this module writes nothing."""
    print("reference crops (mockup extracts, inspected before use)")
    ref = Image.open(REF)
    for name, box in {
        "hero-suite": (520, 62, 1092, 366),
        "contact-suite": (650, 898, 1382, 1078),
    }.items():
        c = ref.crop(box)
        c.save(CROPS / f"{name}.png")
        print(f"  {name+'.png':28} {c.width:>5}x{c.height:<5} aspect {c.width/c.height:.2f}")

    # Both the hero plate and the contact banner come from the mockup rather than
    # from the licensed studio photograph. That photograph was graded warm and
    # compared against the crop at render size: it stayed blue, it is a bedroom
    # rather than a grading suite, and it is dominated by a seated figure. The crop
    # is warm, shows colour wheels and scopes, and contains no person.
    print("\ncontact banner")
    save(Image.open(CROPS / "contact-suite.png"), "contact-suite", 1500, 732 / 180)

    print("\nproject stills (licensed photographs — thumbnails in the mockup have\n"
          "play controls and titles baked in, so no clean crop exists there)")
    save(Image.open(SRC / "set-free-fire.jpg"), "work-free-fire", 900, 16 / 10)
    save(Image.open(SRC / "set-c4c.jpg"), "work-c4c", 900, 16 / 10)
    # Ungraded: this frame is already saturated neon, and pushing a cinematic
    # grade through it clipped the reds into a flat magenta.
    save(Image.open(SRC / "look-neon.jpg"), "work-brand-demo", 900, 16 / 10, ay=.42)

    print("\nlook pairs — one photograph each, written twice")
    # The night-street frame was tried here first and rejected by eye: it is
    # already a cool scene, so a cinematic shadow tint turned the whole plate
    # navy and the grade read as damage rather than as a look.
    # Six examples, one grade each. The first three are unchanged; the last three
    # were added so the gallery under the comparison has real work to show rather
    # than three thumbnails repeated.
    # Five examples, one grade each. look-camera.jpg and grade-source.jpg are
    # deliberately NOT used anywhere: no photographer was ever recorded for
    # either file, and an asset whose provenance cannot be stated does not go
    # on the page - not even as a development placeholder.
    pairs = {
        "cinematic": ("look-dunes.jpg", .50),
        "commercial": ("look-water.jpg", .30),
        "natural": ("look-portrait.jpg", .50),
        "neon": ("look-neon.jpg", .46),
        "product": ("about-gear.jpg", .50),
    }
    palettes: dict[str, list[str]] = {}
    for look, (fn, ay) in pairs.items():
        base = Image.open(SRC / fn)
        save(base, f"look-{look}-original", 1500, 2.39, ay=ay)
        g = grade(base, look)
        save(g, f"look-{look}-graded", 1500, 2.39, ay=ay)
        save(g, f"look-{look}-thumb", 420, 16 / 10, ay=ay)
        palettes[look] = palette(crop_to(g, 2.39, .5, ay))
        print(f"    palette {look:11} {' '.join(palettes[look])}")

    print("\nabout")
    save(Image.open(SRC / "about-gear.jpg"), "about-gear", 1000, 4 / 3)

    # ------------------------------------------------------------- hero slides
    #
    # Four stills for the hero slider, all at the plate's 1.88 aspect so the
    # frame never changes height as the slides move - the left-hand type column
    # must not be pushed around by a picture changing.
    #
    # No slide carries a figure who could read as a portrait of Omar. The crew
    # frame is a wide shot of a unit at work, which is plainly a crew and not a
    # person being introduced; the remaining three contain no people at all.
    HERO_ASPECT = 1300 / 691
    print("\nhero slides")
    save(Image.open(CROPS / "hero-suite.png"), "hero-suite", 1300, HERO_ASPECT)
    save(Image.open(SRC / "set-free-fire.jpg"), "hero-set", 1300, HERO_ASPECT, ay=.46)
    # Graded, because the slide says it is a graded frame. Same operations as the
    # comparison above - no CSS filter stands in for a grade anywhere here. The
    # crop is wider and higher than the project card's, so the two never read as
    # the same picture twice.
    save(grade(Image.open(SRC / "set-c4c.jpg"), "interior"), "hero-night", 1300, HERO_ASPECT, ay=.44)

    ts = ROOT / "src/content/palettes.ts"
    ts.write_text(
        "// Generated by scripts/prepare_media.py — do not edit by hand.\n"
        "// The dominant colours actually present in each graded frame, read off the\n"
        "// pixels. Not brand colours, and not invented grading values.\n\n"
        "export const gradePalettes: Record<string, readonly string[]> = "
        + json.dumps(palettes, indent=2) + " as const;\n",
        encoding="utf-8",
    )
    print(f"\nwrote {ts.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
