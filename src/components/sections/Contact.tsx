import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";

/**
 * The closing banner from the approved reference: one wide rounded frame, the
 * invitation on the left, the suite photograph bleeding in from the right.
 *
 * "Book a Meeting" points at Omar's email, because that is the only contact
 * route that exists. There is no scheduling link to send people to, and
 * inventing one would publish a dead address — so the button says what it
 * actually does. If a booking URL is approved later, only the href changes.
 *
 * The email address is a live mailto. It comes from Omar's own CV and is the
 * only contact route that exists; the owner's confirmation of the address
 * itself is still outstanding and is tracked in
 * governance/LAUNCH_BLOCKERS.md rather than printed on the page.
 */
export function Contact() {
  const email = profile.contacts.find((c) => c.label === "Email");

  return (
    <Reveal className="shell">
      <div className="relative overflow-hidden rounded-[var(--radius-frame)] border border-hairline">
        <Image
          src="/media/dev/contact-suite.webp"
          alt=""
          width={1500}
          height={369}
          sizes="(min-width: 1024px) 85rem, 100vw"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        {/* The scrim stays black in BOTH themes. It is what makes the
            copy readable over the photograph, and the photograph does not
            get lighter because the page did. The text on top of it uses the
            fixed on-media inks for the same reason. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/45 md:via-black/72 md:to-transparent"
        />

        <div className="relative px-6 py-11 sm:px-9 md:max-w-[34rem] md:py-14 lg:px-12">
          <h2 className="text-banner font-medium text-on-media">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-[26rem] text-[0.9375rem] leading-relaxed text-on-media-muted">
            Let&rsquo;s discuss your footage and bring your vision to life.
          </p>

          {email && (
            <div className="mt-7">
              <a
                href={email.href}
                className="inline-flex h-11 items-center gap-2.5 rounded-[var(--radius-control)] bg-brand px-5 text-[0.875rem] font-medium text-on-brand transition-colors hover:bg-brand-hover"
                style={{ transitionDuration: "var(--duration-hover)" }}
              >
                <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="4" width="15" height="13" rx="1.8" />
                  <path d="M2.5 8h15M6.5 2.5v3M13.5 2.5v3" />
                </svg>
                Book a Meeting
              </a>
              {/* Says what the button does. "Book a Meeting" over a mail
                  link would otherwise imply a calendar this site does not
                  have — there is no approved scheduling URL to send anyone
                  to, and inventing one would publish a dead address. */}
              <p className="mt-3 text-meta text-on-media-faint">
                Opens your email app — {email.display}
              </p>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
