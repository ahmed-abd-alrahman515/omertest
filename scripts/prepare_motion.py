"""
Demonstration clips for the hero slider and the video showcase.

WHAT THESE ARE. Each clip is ONE licensed photograph from `media-src/`, graded
with the same colour operations as the Color Stories pairs (prepare_media.py),
then given a slow camera move and encoded to H.264. They exist so the video
slide, the player, the dialog, the pause-on-leave behaviour and the vertical
layout can be built and verified against a real file instead of a grey box.

WHAT THESE ARE NOT. They are not Omar's footage, not his edits, not his
grading work, and not clips from any production. Nothing on the page attributes
them to him: every one of them carries a visible demonstration label and the
photographer's credit, exactly as the stills do.

They are also not stock video. No video was downloaded for this build - these
are derived from photographs already licensed and already in the repository,
so the provenance of every frame is the one recorded in MEDIA_MANIFEST.md.

Replace with Omar's approved footage before launch, or remove the section.

Run:  python scripts/prepare_motion.py       (needs ffmpeg on PATH)
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from prepare_media import crop_to, grade  # noqa: E402  (same pipeline, not a copy of it)

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "media-src"
OUT = ROOT / "public/media/dev"
TMP = ROOT / ".scratch/motion"
OUT.mkdir(parents=True, exist_ok=True)
TMP.mkdir(parents=True, exist_ok=True)

FPS = 30

# name, source, look, (w, h), seconds, move
#
# The move is always slow enough to read as a locked-off camera drifting, not
# as an effect. A still photograph pushed hard looks like a slideshow; pushed
# gently over nine seconds it looks like a long lens on sticks.
CLIPS = [
    ("reel-dunes", "look-dunes.jpg", "cinematic", (1280, 680), 9, "in"),
    ("reel-set", "set-c4c.jpg", "interior", (1280, 720), 10, "right"),
    ("reel-neon", "look-neon.jpg", "neon", (1280, 720), 8, "in"),
    ("reel-portrait", "look-portrait.jpg", "natural", (720, 1280), 8, "in"),
]


def build(name: str, src: str, look: str, size: tuple[int, int], secs: int, move: str) -> None:
    w, h = size
    frames = FPS * secs

    # Grade first, at full resolution, then crop to the delivery aspect at
    # roughly twice the output width. zoompan samples from this, so the extra
    # resolution is what keeps the move free of stepping.
    base = grade(Image.open(SRC / src), look)
    plate = crop_to(base, w / h, .5, .42 if move == "in" else .5)
    plate = plate.resize((w * 2, h * 2), Image.LANCZOS)
    still = TMP / f"{name}.png"
    plate.save(still)

    if move == "in":
        z = f"1+0.10*on/{frames - 1}"
        x, y = "iw/2-(iw/zoom/2)", "ih/2-(ih/zoom/2)"
    else:  # a slow lateral drift, held at a fixed focal length
        z = "1.10"
        x = f"(iw-iw/zoom)*on/{frames - 1}"
        y = "ih/2-(ih/zoom/2)"

    mp4 = OUT / f"{name}.mp4"
    cmd = [
        "ffmpeg", "-y", "-loop", "1", "-i", str(still),
        "-vf", (
            f"zoompan=z='{z}':x='{x}':y='{y}':d={frames}:s={w}x{h}:fps={FPS},"
            "format=yuv420p"
        ),
        "-frames:v", str(frames),
        "-c:v", "libx264", "-preset", "slow", "-crf", "23",
        "-movflags", "+faststart", "-an",
        str(mp4),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # The poster is the clip's own first frame, so nothing jumps when playback
    # starts. It is also what shows when a browser refuses to autoplay.
    poster = plate.resize((w, h), Image.LANCZOS)
    poster.save(OUT / f"{name}-poster.webp", "WEBP", quality=84, method=6)

    kb = mp4.stat().st_size // 1024
    print(f"  {name + '.mp4':22} {w:>4}x{h:<4} {secs}s {kb:>5} KB   poster {name}-poster.webp")


print("demonstration clips (licensed stills, graded and moved - not Omar's footage)")
for clip in CLIPS:
    build(*clip)
print("\ndone")
