"use client";

import Link from "next/link";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useEffect, useRef, useState } from "react";

/**
 * The header from the approved reference: a two-line wordmark on the left, a
 * short nav and one filled action on the right, a hairline underneath.
 *
 * It is 72px tall and stays 72px tall. The previous build shrank the header on
 * scroll, which meant the page shifted under the reader for no reason; a
 * reference built on restraint does not need the trick.
 *
 * The mobile panel is always in the DOM and switched with `inert`, so its
 * links are genuinely unreachable while it is closed — `display:none` would do
 * the same, but then the panel could not transition.
 */
const NAV = [
  { href: "#work", label: "Work" },
  { href: "#color", label: "Color" },
  { href: "#video", label: "Video" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/88 backdrop-blur-md">
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Link
            href="#top"
            className="-my-1 shrink-0 py-1"
            aria-label="Omar Taher — home"
          >
            <span className="block text-[1.0625rem] font-semibold tracking-[0.1em] text-ink">
              OMAR TAHER
            </span>
            <span className="label mt-1 block text-[0.625rem] text-ink-faint">
              Colorist · Video Editor
            </span>
          </Link>

          <nav
            aria-label="Sections"
            // gap-9 is the right rhythm once there is room for it, but between
            // 768 and 1024 the five links, the theme switch and the CTA do not fit
            // at that spacing and the CTA label wraps to two lines. The gap
            // tightens; the type does not shrink.
            className="hidden items-center gap-4 md:flex lg:gap-7 xl:gap-9"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-nav text-ink-muted transition-colors hover:text-ink"
                style={{ transitionDuration: "var(--duration-hover)" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="whitespace-nowrap text-nav text-ink-muted transition-colors hover:text-ink"
              style={{ transitionDuration: "var(--duration-hover)" }}
            >
              Contact
            </Link>
            <ThemeToggle className="h-10 w-10" />
            <Link
              href="#contact"
              className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] whitespace-nowrap bg-brand px-4 text-nav font-medium text-on-brand transition-colors hover:bg-brand-hover"
              style={{ transitionDuration: "var(--duration-hover)" }}
            >
              Book a Meeting
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </Link>
          </nav>

          {/* On mobile the theme switch sits beside the burger rather than
              inside the panel: changing the theme is not a navigation
              decision, and it should not cost two taps. `md:contents` drops
              this wrapper on desktop, where the switch lives in the nav. */}
          <div className="flex items-center gap-0.5 md:contents">
            <ThemeToggle className="h-11 w-11 md:hidden" />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            >
              <span className="sr-only">
                {open ? "Close menu" : "Open menu"}
              </span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M3.5 8h17M3.5 16h17" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/*
        The panel is a SIBLING of <header>, not a child, and that is load
        bearing. The header carries `backdrop-blur`, and backdrop-filter makes
        an element the containing block for its `fixed` descendants — so inside
        the header this panel resolved top/bottom against the 72px bar and
        collapsed to 16px tall, spilling its links over the hero. Out here the
        viewport is the containing block again and `bottom-0` means the bottom
        of the screen.
      */}
      <div
        id="mobile-nav"
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-x-0 top-[72px] bottom-0 z-40 bg-canvas px-[clamp(1.25rem,4vw,2rem)] pt-4 transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ transitionDuration: "var(--duration-hover)" }}
      >
        <nav aria-label="Sections, mobile" className="flex flex-col">
          {[...NAV, { href: "#contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-hairline py-4 text-[1.375rem] font-medium text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-7 inline-flex h-12 items-center rounded-[var(--radius-control)] bg-brand px-5 text-[0.9375rem] font-medium text-on-brand"
        >
          Book a Meeting
        </Link>
      </div>
    </>
  );
}
