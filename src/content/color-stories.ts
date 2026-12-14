import type { GradePair } from "@/types/content";
import { DEV, unsplash } from "./media";
import { gradePalettes } from "./palettes";

/**
 * COLOR STORIES — the signature interaction.
 *
 * Five examples. Each one is an honest demonstration, not Omar's grading work:
 *
 *   ONE licensed photograph, written to disk TWICE.
 *   - `original` is the photographer's frame, untouched.
 *   - `graded`  is that same frame put through real colour operations in
 *     scripts/prepare_media.py — lift/gamma/gain in linear light, a contrast
 *     S-curve pivoted on middle grey, a luma-weighted saturation push,
 *     split-toning and a vignette.
 *
 * Because both come from one source file at one crop, the two frames are in
 * perfect register at every width. No CSS filter simulates a grade anywhere on
 * this site; that would be inventing work nobody did.
 *
 * The palettes are read off the graded pixels, so a swatch row is a true
 * description of the frame above it rather than decoration.
 *
 * Replace with owner-approved original/graded pairs of the SAME frames before
 * launch. If none are supplied, remove the section — do not ship the demo.
 */

function pair(
  id: string,
  label: string,
  category: string,
  summary: string,
  file: string,
  alt: { before: string; after: string },
  credit: GradePair["credit"],
): GradePair {
  const common = { width: 1500, height: 628, approval: "demo_placeholder" as const, credit };
  return {
    id,
    label,
    category,
    summary,
    original: { src: `${DEV}/look-${file}-original.webp`, alt: alt.before, ...common },
    graded: { src: `${DEV}/look-${file}-graded.webp`, alt: alt.after, ...common },
    thumb: {
      src: `${DEV}/look-${file}-thumb.webp`,
      alt: "",
      width: 420,
      height: 262,
      approval: "demo_placeholder",
      credit,
    },
    palette: gradePalettes[id] ?? [],
    sameFrame: true,
    sourceNote:
      "One licensed photograph, graded here to demonstrate the comparison. Not Omar's work.",
    approval: "demo_placeholder",
    credit,
  };
}

export const gradePairs: GradePair[] = [
  pair(
    "cinematic",
    "Cinematic",
    "Landscape",
    "Cool shadows, warm highlights, deep contrast.",
    "cinematic",
    {
      before: "Sand dunes at sunset, as photographed.",
      after: "The same dunes graded for a cinematic look: cooler shadows in the valleys, the sun held warm, deeper contrast and a vignette.",
    },
    unsplash("Fabian Struwe", "sand-dunes-during-sunset"),
  ),
  pair(
    "commercial",
    "Commercial",
    "Lifestyle",
    "Bright, clean and saturated.",
    "commercial",
    {
      before: "A swimmer above a pool seen from overhead, as photographed.",
      after: "The same pool frame graded for commercial work: brighter, cleaner and more saturated, with the cyan held true.",
    },
    unsplash("Emilio Garcia", "person-about-to-dive-on-swimming-pool"),
  ),
  pair(
    "natural",
    "Natural",
    "Portrait",
    "Gentle contrast, true skin tones.",
    "natural",
    {
      before: "A backlit portrait in late sun, as photographed.",
      after: "The same portrait graded naturally: gentle contrast, skin held true, a touch of warmth in the highlights.",
    },
    unsplash("Felicia Varzari", "young-woman-with-short-brown-hair-backlit-by-the-sun"),
  ),
  pair(
    "neon",
    "Night & Neon",
    "Night exterior",
    "Contrast and cool shadows, saturation held back.",
    "neon",
    {
      before: "A figure silhouetted against dense neon signage at night, as photographed.",
      after: "The same night frame graded: deeper contrast, shadows cooled, saturation pulled back so the signage separates instead of blooming.",
    },
    unsplash("Jahanzeb Ahsan", "a-person-stands-silhouetted-against-neon-lights"),
  ),
  pair(
    "product",
    "Product",
    "Equipment",
    "Clean, neutral, a little brighter.",
    "product",
    {
      before: "A desk of cinema camera bodies, lenses and monitors in low light, as photographed.",
      after: "The same desk graded for product work: brighter and cleaner, with almost no tint, so the equipment reads as the colour it is.",
    },
    unsplash("Jakub \u017berdzicki", "desk-with-cameras-lenses-and-computer-screen"),
  ),
];
