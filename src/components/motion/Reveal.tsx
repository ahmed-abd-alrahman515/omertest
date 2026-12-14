"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger direct children instead of moving the wrapper as one block. */
  stagger?: number;
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Scroll entrance for ordinary content.
 *
 * Deliberately NOT GSAP. This is a fade and a short rise — a straightforward
 * transition, and CSS owns those. Using a scroll-driven JS timeline here would
 * mean every section's legibility depends on requestAnimationFrame still
 * running, and rAF is throttled or suspended in a background tab. A reader who
 * restores a tab mid-page would find blank sections. IntersectionObserver
 * callbacks and CSS transitions do not have that failure mode.
 *
 * GSAP is still used where it earns its place: the hero entrance and the
 * closing statement, both of which are sequenced multi-element choreography.
 *
 * Content is rendered visible in the HTML. We only hide an element if it is
 * below the fold at mount, so nothing ever flashes out of existence, and with
 * JavaScript off nothing is hidden at all.
 */
export function Reveal({
  children,
  stagger = 0,
  delay = 0,
  as: Tag = "div",
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets: HTMLElement[] = stagger
      ? (Array.from(el.children) as HTMLElement[])
      : [el];
    if (targets.length === 0) return;

    // Already on screen? Leave it exactly as the server rendered it.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    targets.forEach((t, i) => {
      t.style.opacity = "0";
      t.style.transform = "translate3d(0, 26px, 0)";
      t.style.transition =
        `opacity 820ms var(--ease-cinematic) ${delay + i * stagger}s, ` +
        `transform 820ms var(--ease-cinematic) ${delay + i * stagger}s`;
    });

    const reveal = () => {
      targets.forEach((t) => {
        t.style.opacity = "1";
        t.style.transform = "translate3d(0, 0, 0)";
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      // If this unmounts mid-transition, do not leave content stuck invisible.
      targets.forEach((t) => {
        t.style.opacity = "";
        t.style.transform = "";
        t.style.transition = "";
      });
    };
  }, [stagger, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
