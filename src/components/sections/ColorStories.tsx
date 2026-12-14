"use client";

import Image from "next/image";
import { useState } from "react";
import type { GradePair } from "@/types/content";
import { GradeComparison } from "@/components/interactive/GradeComparison";
import { Button } from "@/components/ui/Button";

/**
 * Color Stories — the signature interaction.
 *
 * THE LAYOUT PROBLEM THIS FIXES. The earlier build ran three columns of one
 * row each: introduction, comparison, and a sidebar carrying the palette and
 * three tall thumbnails. The sidebar was the tallest thing in the section, so
 * the row grew to its height and left a black void under the comparison - the
 * most expensive space on the page, holding nothing. The sidebar is now a
 * compact list, and the space it used to waste is a gallery of every example
 * in the set.
 *
 * ONE SELECTION, FOUR CONSEQUENCES, ALL REAL. Choosing an example - from the
 * list on the right or the gallery underneath, which are two views of the same
 * state, never two controls - changes the frames in the comparison, the swatch
 * row, the selected markers in both lists, and returns the divider to centre.
 * The divider resets because `key={pair.id}` remounts the comparison: React's
 * own mechanism, not an effect writing state after the fact.
 *
 * THE SWATCHES ARE NOT DECORATION. They are the dominant colours read off each
 * graded frame's pixels by scripts/prepare_media.py. They describe the picture
 * above them.
 */
export function ColorStories({ pairs }: { pairs: GradePair[] }) {
  const [active, setActive] = useState(0);
  const pair = pairs[active] ?? pairs[0];
  if (!pair) return null;

  return (
    <div className="shell grid gap-x-10 gap-y-9 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11.5rem)] lg:items-start">
      <div className="lg:row-start-1">
        <p className="label text-ink-faint">Color Stories</p>
        <h2 className="mt-3 text-section font-medium text-ink-max">
          The Power
          <br className="hidden lg:block" /> of Color
        </h2>
        <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-relaxed text-ink-muted">
          See how color grading can transform the mood, emotion and story of a
          scene. Drag the divider, or choose a frame.
        </p>
        <div className="mt-6">
          <Button href="#contact" variant="quiet">
            Start a color project
          </Button>
        </div>
      </div>

      <div className="lg:col-start-2 lg:row-start-1">
        <GradeComparison key={pair.id} pair={pair} />
      </div>

      <div className="flex flex-col gap-7 lg:col-start-3 lg:row-start-1">
        <div>
          <p className="label text-ink-faint">Grade Palette</p>
          {/* Five across, always — a grid rather than a flex row, so the
              swatches shrink with the column instead of wrapping to a
              second line at narrow widths. The colours transition because
              the elements persist across a change of example. */}
          <ul className="mt-3 grid max-w-[13rem] grid-cols-5 gap-1.5">
            {pair.palette.map((hex, i) => (
              <li key={i}>
                <span
                  className="block aspect-square rounded-[0.3rem] border border-hairline transition-colors"
                  style={{
                    backgroundColor: hex,
                    transitionDuration: "var(--duration-reveal)",
                  }}
                />
                <span className="sr-only">{hex}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-meta text-ink-faint">
            Read from the graded frame.
          </p>
        </div>

        <div>
          <p className="label text-ink-faint">Look Variations</p>
          {/* Rows, not thumbnails. The pictures are in the gallery below the
              comparison; repeating them here is what made this column taller
              than the frame it was describing. */}
          <ul className="mt-3 flex flex-col">
            {pairs.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`group flex w-full items-center gap-2.5 border-l py-2 pl-3 text-left transition-colors ${
                    i === active
                      ? "border-brand"
                      : "border-hairline hover:border-hairline-strong"
                  }`}
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  <span aria-hidden="true" className="flex shrink-0 gap-px">
                    {p.palette.slice(0, 4).map((hex, n) => (
                      <span
                        key={n}
                        className="block h-3.5 w-1.5"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span
                    className={`text-[0.8125rem] transition-colors ${
                      i === active ? "text-ink" : "text-ink-faint group-hover:text-ink-muted"
                    }`}
                    style={{ transitionDuration: "var(--duration-hover)" }}
                  >
                    {p.label}
                  </span>
                  <span className="sr-only">{p.summary}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The gallery. On desktop it sits in the comparison's column, directly
          under it, filling what used to be empty. On a phone it is a snapping
          scroller rather than a stack of large thumbnails. */}
      <div className="lg:col-start-2 lg:row-start-2">
        <div className="flex items-baseline justify-between gap-5 border-t border-hairline pt-5">
          <p className="label text-ink-faint">More frames</p>
          <p className="text-meta text-ink-faint">
            {active + 1} / {pairs.length}
          </p>
        </div>

        {/* `relative` is load bearing. Each button carries an sr-only span, and
            Tailwind's sr-only is position:absolute — so without a positioned
            ancestor here, those spans resolve against the initial containing
            block, escape this scroller's clip at their static position out to
            the right, and push the whole DOCUMENT's scroll width past the
            viewport. At 390px that was 286px of horizontal scroll on every
            page. One word fixes it; nothing about it is visible. */}
        <ul className="scroll-x-clean relative mt-4 -mx-[clamp(1.25rem,0.55rem+2.8vw,4.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1.25rem,0.55rem+2.8vw,4.5rem)] pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:px-0">
          {pairs.map((p, i) => (
            <li key={p.id} className="w-[9.5rem] shrink-0 snap-start sm:w-auto">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className="group block w-full text-left"
              >
                <span
                  className={`block overflow-hidden rounded-[0.4rem] border transition-colors ${
                    i === active
                      ? "border-brand"
                      : "border-hairline group-hover:border-hairline-strong"
                  }`}
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  <Image
                    src={p.thumb.src}
                    alt=""
                    width={p.thumb.width}
                    height={p.thumb.height}
                    sizes="(min-width: 640px) 160px, 152px"
                    className={`block aspect-[16/10] w-full object-cover transition-all ${
                      i === active
                        ? "opacity-100"
                        : "opacity-55 group-hover:opacity-85"
                    }`}
                    style={{ transitionDuration: "var(--duration-hover)" }}
                  />
                </span>
                <span
                  className={`mt-2 block text-[0.8125rem] leading-tight transition-colors ${
                    i === active ? "text-ink" : "text-ink-faint group-hover:text-ink-muted"
                  }`}
                  style={{ transitionDuration: "var(--duration-hover)" }}
                >
                  {p.label}
                </span>
                <span className="mt-0.5 block text-meta text-ink-faint">
                  {p.category}
                </span>
                <span className="sr-only">
                  {p.summary} Show this comparison.
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
