"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroSlider } from "@/components/interactive/HeroSlider";
import { heroSlides } from "@/content/hero-media";

/**
 * The hero, from the approved reference: type on the left, the grading suite
 * on the right, both centred on one line.
 *
 * It is deliberately NOT full height. A 420–480px plate leaves the Selected
 * Work section visible almost immediately on a laptop, which is the point —
 * the work should be one small scroll away, not behind a title card.
 *
 * This is the only orchestrated entrance on the page, and it is the only place
 * GSAP is used. Everything else reveals with a single CSS transition. The
 * timeline runs once, lasts under 900ms, and is skipped entirely when the
 * viewer has asked for reduced motion.
 *
 * The plate is now a slider rather than one still — see HeroSlider for how it
 * holds its height and handles the clip. The entrance animates the frame once,
 * as before; the slider takes over after that.
 *
 * No slide carries a figure who could be mistaken for Omar. The first is an
 * extract from the approved design mockup that stops before the seated figure
 * in it: on a page headed OMAR TAHER, a person at the desk reads as a portrait
 * of Omar, which would be a fabricated claim.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-anim]", { opacity: 1, clearProps: "all" });
        document.getElementById("pre-anim")?.remove();
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          gsap.set("[data-anim]", { clearProps: "all" });
          document.getElementById("pre-anim")?.remove();
        },
      });

      tl.fromTo(
        "[data-anim='plate']",
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.86 },
      )
        .fromTo(
          "[data-anim='line']",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.56, stagger: 0.07 },
          0.16,
        )
        .fromTo(
          "[data-anim='actions']",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.44,
        );

      // If anything above throws or a font blocks, the page must not stay
      // blank. Clear the pre-paint rule regardless after one second.
      const guard = window.setTimeout(() => {
        document.getElementById("pre-anim")?.remove();
      }, 1000);
      return () => window.clearTimeout(guard);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="shell">
      <div className="grid items-center gap-9 py-12 md:py-14 lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] lg:gap-14 lg:py-16">
        <div className="max-w-[34rem]">
          {/* Each phrase holds together, so a break can only land on a
              slash. Without this the tracked-out line orphans "CREATION"
              onto a line of its own at 390px. */}
          <p data-anim="line" className="label text-ink-faint">
            <span className="whitespace-nowrap">Color Grading</span> <Slash />{" "}
            <span className="whitespace-nowrap">Video Editing</span> <Slash />{" "}
            <span className="whitespace-nowrap">Content Creation</span>
          </p>

          <h1 className="mt-5 text-hero font-medium text-ink-max">
            <span data-anim="line" className="block">
              Crafting emotion
            </span>
            <span data-anim="line" className="block italic text-brand-ink-hi">
              through color
            </span>
          </h1>

          <p
            data-anim="line"
            className="mt-5 max-w-[32rem] text-lede text-ink-muted"
          >
            I&rsquo;m Omar Taher, a colorist and video editor who helps creators
            and brands bring their stories to life with cinematic color and
            refined edits.
          </p>

          <div data-anim="actions" className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="#work">See Selected Work</Button>
            <Button href="#services" variant="quiet">
              My Services
            </Button>
          </div>

          {/* The social row sits under the actions, on the same rule the
              quiet button ends on, and is deliberately the quietest thing in
              the column: two glyphs, no chips, no circles. */}
          <div
            data-anim="actions"
            // inline-flex, so the hairline above it is the width of the row
            // rather than the width of the column. A full-width rule over two
            // small glyphs advertises the empty space beside them.
            className="mt-7 inline-flex items-center gap-4 border-t border-hairline pt-5"
          >
            <span className="label text-ink-faint">Elsewhere</span>
            <SocialLinks className="-my-1" />
          </div>
        </div>

        <div data-anim="plate">
          <HeroSlider slides={heroSlides} />
        </div>
      </div>
    </div>
  );
}

function Slash() {
  return <span className="mx-1.5 text-hairline-strong">/</span>;
}
