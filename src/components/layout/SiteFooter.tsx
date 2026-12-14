import Link from "next/link";
import { profile } from "@/content/profile";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * A conventional footer, built properly: four columns, a thin rule, a bottom
 * bar, and nothing else.
 *
 * What it replaced was two lines of text and, beneath them, a panel of
 * engineering notes addressed to the build rather than to a visitor. Those
 * notes now live in governance/LAUNCH_BLOCKERS.md, where they are read by the
 * people who can act on them. Removing the panel from the page did not clear
 * a single item on it.
 *
 * Every link here goes somewhere real. There is no Privacy or Terms column
 * standing in for pages that do not exist, and the navigation column points at
 * sections of this page, because this page is the whole site.
 */
const NAV = [
  { href: "#top", label: "Home" },
  { href: "#work", label: "Selected Work" },
  { href: "#color", label: "Color Stories" },
  { href: "#video", label: "Video Editing" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
] as const;

export function SiteFooter() {
  const email = profile.contacts.find((c) => c.label === "Email");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline">
      <div className="shell grid gap-x-10 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:py-14">
        <div>
          <p className="text-[1.0625rem] font-semibold tracking-[0.1em] text-ink">
            OMAR TAHER
          </p>
          <p className="mt-2 text-[0.8125rem] text-brand-ink-hi">
            Commercial Colorist &amp; Video Editor
          </p>
          <p className="mt-4 max-w-[26rem] text-[0.8125rem] leading-relaxed text-ink-muted">
            Cinematic color, storytelling and production for brands,
            commercials and creators — from the grade through to the final cut.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="label text-ink-faint">Navigate</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.8125rem] text-ink-muted transition-colors hover:text-ink"
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="label text-ink-faint">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[0.8125rem]">
            {email && (
              <li>
                <a
                  href={email.href}
                  className="text-ink-muted transition-colors hover:text-ink"
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  {email.display}
                </a>
              </li>
            )}
            <li className="text-ink-muted">{profile.location}</li>
            {email && (
              <li className="pt-1">
                <a
                  href={`${email.href}?subject=${encodeURIComponent("Project inquiry")}`}
                  className="inline-flex items-center gap-2 border-b border-hairline-strong pb-0.5 text-ink transition-colors hover:border-brand-ink hover:text-brand-ink-hi"
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  Start a project
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="label text-ink-faint">Elsewhere</h2>
          <SocialLinks variant="footer" className="mt-4" />
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-hairline py-5">
        <p className="text-meta text-ink-faint">
          © {year} Omar Taher. All rights reserved.
        </p>
        <Link
          href="#top"
          className="group inline-flex items-center gap-2 text-meta text-ink-faint transition-colors hover:text-ink"
          style={{ transitionDuration: "var(--duration-hover)" }}
        >
          Back to top
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="h-3 w-3 transition-transform group-hover:-translate-y-0.5"
            style={{ transitionDuration: "var(--duration-hover)" }}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" />
          </svg>
        </Link>
      </div>
    </footer>
  );
}
