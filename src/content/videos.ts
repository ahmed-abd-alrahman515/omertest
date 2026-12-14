import type { VideoItem } from "@/types/content";
import { DEV, unsplash } from "./media";

/**
 * STORIES IN MOTION — the video showcase.
 *
 * Every item here is a demonstration clip, and every one of them says so on
 * the card, in the player and in its alt text. They exist so the player, the
 * dialog, the pause-on-leave behaviour and the vertical format can be built
 * and verified against real files.
 *
 * Each clip is ONE licensed photograph from media-src/, graded with the same
 * colour operations as the Color Stories pairs, then given a slow camera move
 * and encoded (scripts/prepare_motion.py). No stock video was downloaded, so
 * every frame traces to a licence already recorded in MEDIA_MANIFEST.md.
 *
 * `roles` is empty on all three, and stays empty. Omar edited none of this,
 * shot none of it and graded none of it, so there is no role to name - and a
 * showcase that credits him with a demonstration is worth less than one that
 * admits the footage has not arrived yet.
 *
 * Replace with Omar's approved edits before launch, or remove the section.
 */
const DEMO = "Demonstration clip — a licensed photograph graded and moved here. Not Omar's footage.";

export const videos: VideoItem[] = [
  {
    id: "night-unit",
    title: "Night unit",
    roles: [],
    summary:
      "A long, slow move across a lit stage. Built to show how the player handles a landscape piece: real controls, nothing autoplaying with sound.",
    orientation: "landscape",
    src: `${DEV}/reel-set.mp4`,
    poster: {
      src: `${DEV}/reel-set-poster.webp`,
      alt: "A crew silhouetted against a large soft light on a darkened stage, graded warm.",
      width: 1280,
      height: 720,
      approval: "demo_placeholder",
      credit: unsplash("Huong Do", "a-group-of-people-standing-around-a-camera-in-the-dark"),
    },
    approval: "demo_placeholder",
    note: DEMO,
  },
  {
    id: "neon-street",
    title: "Neon street",
    roles: [],
    summary:
      "A saturated night exterior held back rather than pushed — contrast and a cool shadow carry the separation instead of saturation.",
    orientation: "landscape",
    src: `${DEV}/reel-neon.mp4`,
    poster: {
      src: `${DEV}/reel-neon-poster.webp`,
      alt: "A figure silhouetted against dense neon signage at night.",
      width: 1280,
      height: 720,
      approval: "demo_placeholder",
      credit: unsplash("Jahanzeb Ahsan", "a-person-stands-silhouetted-against-neon-lights"),
    },
    approval: "demo_placeholder",
    note: DEMO,
  },
  {
    id: "portrait-vertical",
    title: "Vertical portrait",
    roles: [],
    summary:
      "The 9:16 case, in its own frame rather than cropped out of a landscape one — the format most social work is actually delivered in.",
    orientation: "vertical",
    src: `${DEV}/reel-portrait.mp4`,
    poster: {
      src: `${DEV}/reel-portrait-poster.webp`,
      alt: "A backlit portrait in late daylight, graded with gentle contrast and true skin tones.",
      width: 720,
      height: 1280,
      approval: "demo_placeholder",
      credit: unsplash("Felicia Varzari", "young-woman-with-short-brown-hair-backlit-by-the-sun"),
    },
    approval: "demo_placeholder",
    note: DEMO,
  },
];
