import type { SocialLink } from "@/types/content";

/**
 * THE one social list. The hero row and the footer column both read it, so
 * they cannot drift apart, and adding a platform is a single edit here.
 *
 * Two profiles exist, and only two: the Instagram account named in the
 * owner-supplied screenshot, and the LinkedIn profile recorded in the CV.
 * TikTok, YouTube, Vimeo and Behance are NOT listed, because no URL for any of
 * them has been supplied. A guessed handle would publish a dead link under
 * Omar's name, and a link to a platform's home page is not a profile.
 *
 * Both carry approval: "pending_owner" - the values come from Omar's own CV
 * and his own Instagram, but he has not yet confirmed them for publication.
 * See governance/LAUNCH_BLOCKERS.md.
 */
export const socials: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/omartaher.color/",
    handle: "@omartaher.color",
    approval: "pending_owner",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/omartaherr",
    handle: "in/omartaherr",
    approval: "pending_owner",
  },
];
