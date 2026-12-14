import type { Project } from "@/types/content";
import { DEV, unsplash } from "./media";

/**
 * TWO DOCUMENTED PROJECTS, PLUS ONE LABELLED DEMONSTRATION.
 *
 * Roles are taken verbatim from the CV and the developer handoff. Nothing is
 * inferred. In particular NEITHER project carries a colorist credit, because
 * no source attributes one to Omar — and a portfolio that quietly upgrades its
 * own credits is worth less than one with two honest entries.
 *
 * Posters are licensed production photography standing in for Omar's frames.
 * They are labelled on screen and must be replaced before launch. No duration
 * is shown on any card: none is documented, and inventing one would be a
 * factual claim about work that exists.
 *
 * The third entry is a grading demonstration, not a project. Its title says so
 * and it carries no client, no role and no year.
 */
export const projects: Project[] = [
  {
    slug: "free-fire",
    title: "Free Fire",
    roles: ["Director of Photography"],
    description:
      "Narrative production shot by Omar as Director of Photography — camera, lighting and on-set look.",
    poster: {
      src: `${DEV}/work-free-fire.webp`,
      alt: "A film crew gathered around a cinema camera on a lit set. Licensed stock photograph standing in for the project still — not a frame from Free Fire.",
      width: 1800,
      height: 1012,
      approval: "demo_placeholder",
      note: "Placeholder — awaiting approved still",
      credit: unsplash("Jakob Owens", "a-group-of-people-standing-around-a-camera-set-up"),
    },
    approval: "pending_owner",
    pending: ["Final frames or film", "Public credit confirmation", "Year and client"],
  },
  {
    slug: "c4c-rebranding",
    title: "C4C Rebranding Commercial",
    roles: ["Director", "Cinematographer", "Editor"],
    description:
      "Rebranding commercial directed, shot and cut by Omar — concept through to final edit.",
    poster: {
      src: `${DEV}/work-c4c.webp`,
      alt: "A crew working around a camera rig in a darkened space. Licensed stock photograph standing in for the project still — not a frame from the C4C commercial.",
      width: 1800,
      height: 1012,
      approval: "demo_placeholder",
      note: "Placeholder — awaiting approved still",
      credit: unsplash("Huong Do", "a-group-of-people-standing-around-a-camera-in-the-dark"),
    },
    approval: "pending_owner",
    pending: ["Final film", "Public credit confirmation", "Year and client"],
  },
  {
    slug: "brand-film-demo",
    title: "Brand Film (Demonstration)",
    roles: ["Grading demonstration"],
    description:
      "A grading demonstration built for this preview — not a commission, not a client, and not a project Omar has shot or graded.",
    poster: {
      src: `${DEV}/work-brand-demo.webp`,
      alt: "A figure silhouetted against saturated neon signage at night, graded for a cinematic look.",
      width: 900,
      height: 562,
      approval: "demo_placeholder",
      note: "Demonstration — not client work",
      credit: unsplash("Jahanzeb Ahsan", "a-person-stands-silhouetted-against-neon-lights"),
    },
    approval: "demo_placeholder",
    pending: ["Replace with a real approved project, or remove this card"],
  },
];
