import type { MediaCredit } from "@/types/content";

/**
 * TEMPORARY DEVELOPMENT MEDIA.
 *
 * Two sources, neither of them Omar's work:
 *
 *  - `unsplash(...)` — real photographs under the Unsplash License (free for
 *    commercial use, attribution not required; recorded anyway, because
 *    provenance is not optional on this project).
 *
 *  - `mockup(...)` — photographic regions cropped out of the owner-approved
 *    design reference. That reference is an illustrative mockup, so these are
 *    AI-generated illustration, not photographs of anything real. The owner
 *    authorised them explicitly for local preview only.
 *
 * Everything is labelled on screen and listed in governance/MEDIA_MANIFEST.md
 * with the approved asset that must replace it before launch.
 */
export function unsplash(photographer: string, id: string): MediaCredit {
  return {
    photographer,
    source: "Unsplash",
    sourceUrl: `https://unsplash.com/photos/${id}`,
    license: "Unsplash License — free for commercial use, no attribution required",
  };
}

export function mockup(region: string): MediaCredit {
  return {
    photographer: "—",
    source: "Approved design reference",
    sourceUrl: "reference/private/approved_reference_v2.webp",
    license: `Illustrative mockup extract (${region}) — development preview only, not a photograph`,
  };
}

/** Where development media lives. Git-ignored; deleted before launch. */
export const DEV = "/media/dev";
