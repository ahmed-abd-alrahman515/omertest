import type { HeroSlide } from "@/types/content";
import { DEV, mockup, unsplash } from "./media";

/**
 * The hero slider.
 *
 * Four slides: the grading suite, one graded frame in motion, a unit at work,
 * and a night set graded. Between them they say what Omar does - colour,
 * production, camera, finishing - without a line of copy claiming any of it.
 *
 * EVERY still is 1300x691 and the plate's height is fixed in CSS, so a slide
 * change cannot move the type column beside it by a pixel.
 *
 * NONE of this is Omar's work. The suite is an extract from the approved
 * design mockup; the rest are licensed photographs, two of them graded here;
 * the clip is a licensed photograph graded and given a camera move. Each
 * slide's own note says which, and it is shown on screen - a visitor is never
 * left to assume.
 */
const PLATE = { width: 1300, height: 691, approval: "demo_placeholder" as const };

export const heroSlides: HeroSlide[] = [
  {
    id: "suite",
    caption: "Grading suite",
    image: {
      src: `${DEV}/hero-suite.webp`,
      alt: "A grading suite at night: a colour-grading application open on the main display with its colour wheels visible, scopes running on a second monitor, a desk lamp and a plant in warm tungsten light.",
      ...PLATE,
      note: "Illustrative mockup extract — not a photograph of Omar's studio",
      credit: mockup("hero region"),
    },
  },
  {
    id: "reel",
    caption: "Graded frame, in motion",
    image: {
      src: `${DEV}/reel-dunes-poster.webp`,
      alt: "Sand dunes at sunset, graded for a cinematic look: cool shadows in the valleys, the sun held warm.",
      ...PLATE,
      note: "Licensed photograph, graded and given a camera move for this demonstration — not Omar's footage",
      credit: unsplash("Fabian Struwe", "sand-dunes-during-sunset"),
    },
    video: `${DEV}/reel-dunes.mp4`,
  },
  {
    id: "set",
    caption: "On set",
    image: {
      src: `${DEV}/hero-set.webp`,
      alt: "A film crew gathered around a cinema camera on a lit set.",
      ...PLATE,
      note: "Licensed photograph — not one of Omar's productions",
      credit: unsplash("Jakob Owens", "a-group-of-people-standing-around-a-camera-set-up"),
    },
  },
  {
    id: "night",
    caption: "Night unit, graded",
    image: {
      src: `${DEV}/hero-night.webp`,
      alt: "A crew silhouetted against a large soft light on a darkened stage, graded warm with cooled shadows.",
      ...PLATE,
      note: "Licensed photograph, graded here for demonstration — not Omar's work",
      credit: unsplash("Huong Do", "a-group-of-people-standing-around-a-camera-in-the-dark"),
    },
  },
];
