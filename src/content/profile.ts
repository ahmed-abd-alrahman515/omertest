import type { MediaAsset, Profile } from "@/types/content";
import { DEV, unsplash } from "./media";

/**
 * Every line below traces to reference/private/Omar_Taher_CV_Updated.pdf or
 * the developer handoff. Role ORDER follows the current stakeholder direction
 * (colorist first), which overrides the older CV heading order.
 *
 * Contact values exist in the CV but are NOT yet cleared for publication,
 * so they carry approval: "pending_owner" and render as plain text, not links.
 */
export const profile: Profile = {
  name: "Omar Taher",
  roleLine: ["Commercial Colorist", "Video Producer", "Cinematographer"],
  statement:
    "Cinematic color, storytelling, and production for brands, commercials, and film.",
  location: "Cairo, Egypt",
  bio: [
    "I'm a Cairo-based commercial colorist, video producer and cinematographer with more than five years of experience across commercial production, branded content and social video.",
    "I work across the whole process — visual planning and shoot preparation, camera and lighting on set, then editing and the final grade. Color is where I spend most of my time: look development, shot-to-shot consistency, and finishing in DaVinci Resolve on log-based camera workflows.",
    "My background spans agency and freelance work, including around three years as a Multimedia Specialist at Newspeak Agency.",
  ],
  contacts: [
    {
      label: "Email",
      href: "mailto:0martaher0fficial@gmail.com",
      display: "0martaher0fficial@gmail.com",
      approval: "pending_owner",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/omartaher.color/",
      display: "@omartaher.color",
      approval: "pending_owner",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/omartaherr",
      display: "linkedin.com/in/omartaherr",
      approval: "pending_owner",
    },
  ],
  // No portrait: generating one would misrepresent Omar. Section is text-first
  // until an approved photograph is supplied.
  portrait: undefined,
  // No CV asset: the public PDF must be re-confirmed (and its role order
  // updated to lead with Colorist) before it is linked.
  cv: undefined,
};

/**
 * The About still. Equipment, never a face.
 *
 * `profile.portrait` stays undefined until Omar supplies a real photograph of
 * himself and confirms it may be published. Until then this stands in, and the
 * caption beneath it says exactly what it is.
 */
export const aboutStill: MediaAsset = {
  src: `${DEV}/about-gear.webp`,
  alt: "A desk with cinema camera bodies, lenses and a monitor in low light.",
  width: 1500,
  height: 1000,
  approval: "demo_placeholder",
  credit: unsplash("Jakub \u017berdzicki", "desk-with-cameras-lenses-and-computer-screen"),
};
