/**
 * Content model for the Omar Taher landing page.
 *
 * Every publishable item carries an `approval` status. The page renders
 * public claims ONLY from `approved_public` items. Anything else is either
 * hidden or rendered with an explicit, visible development label — it is
 * never presented as finished work or as a factual claim.
 *
 * See governance/06_ASSET_REGISTER.md.
 */

export type Approval =
  /** Owner has confirmed the facts AND the right to publish the media. */
  | "approved_public"
  /** Facts come from the CV/handoff, but media or public credit is unconfirmed. */
  | "pending_owner"
  /** Local development placeholder. Never depicts Omar or his real work. */
  | "demo_placeholder";

/**
 * Where a temporary asset came from. Present on every licensed stock image so
 * provenance travels with the asset instead of living only in a document.
 * Approved work by Omar carries no credit — it is his.
 */
export interface MediaCredit {
  photographer: string;
  source: string;
  sourceUrl: string;
  license: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  /** Intrinsic size, so layout is reserved and CLS stays at zero. */
  width: number;
  height: number;
  approval: Approval;
  /** Shown verbatim in the UI when approval !== "approved_public". */
  note?: string;
  /** Provenance for licensed temporary media. Absent on Omar's own work. */
  credit?: MediaCredit;
}

export interface Project {
  slug: string;
  title: string;
  /** Verified roles only. Never inferred, never expanded. */
  roles: string[];
  description: string;
  poster: MediaAsset;
  /** Only ever set from an owner-approved file. No social-media rips. */
  video?: { src: string; approval: Approval };
  approval: Approval;
  /** What is still missing before this can go public. */
  pending?: string[];
}

export interface GradePair {
  id: string;
  /** Short name shown on the look switcher, e.g. "Cinematic". */
  label: string;
  /** What kind of frame this is: Cinematic, Portrait, Product, Interior... */
  category: string;
  /** One line on what this look does, for the switcher's accessible name. */
  summary: string;
  original: MediaAsset;
  graded: MediaAsset;
  /** Small still of the graded frame, used as the switcher thumbnail. */
  thumb: MediaAsset;
  /**
   * The dominant colours actually present in the graded frame, read off the
   * pixels by scripts/prepare_media.py. Not brand colours, and not invented
   * grading values.
   */
  palette: readonly string[];
  /** Must be true: both frames are the same shot at the same crop. */
  sameFrame: boolean;
  /** Provenance, shown in the UI. Honest about what the viewer is seeing. */
  sourceNote: string;
  approval: Approval;
  credit?: MediaCredit;
}

export interface Service {
  title: string;
  description: string;
}

export interface ContactLink {
  label: string;
  /** Rendered as a real link only when approval === "approved_public". */
  href: string;
  display: string;
  approval: Approval;
}

export interface Profile {
  name: string;
  roleLine: string[];
  statement: string;
  location: string;
  bio: string[];
  contacts: ContactLink[];
  cv?: MediaAsset;
  portrait?: MediaAsset;
}

/** True when an item may be presented to the public as real, finished work. */
export function isPublic(item: { approval: Approval }): boolean {
  return item.approval === "approved_public";
}

/**
 * A social profile.
 *
 * One list, used by the hero and the footer, so the two can never disagree
 * about where Omar is. A platform with no confirmed URL is simply absent -
 * there is no placeholder icon and no link to a platform's home page.
 */
export interface SocialLink {
  /** Matches an icon in components/ui/SocialLinks.tsx. */
  platform: "instagram" | "linkedin" | "email";
  /** Accessible name, e.g. "Instagram". */
  label: string;
  href: string;
  /** Shown as text in the footer. */
  handle: string;
  approval: Approval;
}

/**
 * One slide in the hero.
 *
 * Images and videos are the same shape at the same aspect, so the plate never
 * changes height and the type column beside it cannot be pushed around by a
 * slide change.
 */
export interface HeroSlide {
  id: string;
  /** Short line shown over the slide. Describes the frame, claims nothing. */
  caption: string;
  /** Always present: a video slide uses it as poster and as the no-video fallback. */
  image: MediaAsset;
  /**
   * An H.264 file. Present only on video slides. Loaded when the slide is
   * reached, never during the initial page load.
   */
  video?: string;
}

/**
 * One entry in the video showcase.
 *
 * `orientation` drives the layout rather than a CSS guess, so a vertical
 * short-form piece is presented in its own frame instead of being cropped
 * into a landscape one.
 */
export interface VideoItem {
  id: string;
  title: string;
  /** Verified roles only, and empty on anything that is not Omar's work. */
  roles: string[];
  summary: string;
  orientation: "landscape" | "vertical";
  src: string;
  poster: MediaAsset;
  approval: Approval;
  /** Shown on the card and in the player when approval !== approved_public. */
  note?: string;
}
