"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { GradePair } from "@/types/content";

const SPLIT = 50;

/**
 * The before/after wipe.
 *
 * The control is a real `<input type="range">` stretched over the frame, which
 * is what makes every input work without being written twice: pointer drag,
 * touch drag, a tap anywhere on the track, arrow keys, Home and End, and
 * correct slider semantics for assistive technology all come from the native
 * element. The visible handle is drawn separately and follows the value.
 *
 * `value` is the percentage of the ORIGINAL still showing on the left. The
 * announcement names both sides, because "50% graded" is ambiguous about which
 * half of the frame it is talking about.
 *
 * Both frames are the same photograph at the same crop and the same pixel
 * dimensions, so nothing shifts as the divider moves. The section resets by
 * remounting on `pair.id` rather than by writing state in an effect.
 */
export function GradeComparison({ pair }: { pair: GradePair }) {
  const [value, setValue] = useState(SPLIT);
  const id = useId();

  return (
    <figure className="group">
      <div className="relative overflow-hidden rounded-[var(--radius-frame)] border border-hairline">
        {/* Graded sits underneath and is fully painted; the original is
            clipped over it, so there is never a gap at either extreme. */}
        <Image
          src={pair.graded.src}
          alt={pair.graded.alt}
          width={pair.graded.width}
          height={pair.graded.height}
          sizes="(min-width: 1024px) 55vw, 100vw"
          draggable={false}
          className="block w-full"
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <Image
            src={pair.original.src}
            alt={pair.original.alt}
            width={pair.original.width}
            height={pair.original.height}
            sizes="(min-width: 1024px) 55vw, 100vw"
            draggable={false}
            className="block w-full"
          />
        </div>

        {/* The divider and handle. Decorative: the range input beneath is the
            control, and it carries the accessible name and value. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-on-media/85"
          style={{ left: `${value}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-on-media/70 bg-black/45 backdrop-blur-sm">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-on-media" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.5 6 4 10l3.5 4M12.5 6l3.5 4-3.5 4" />
            </svg>
          </span>
        </div>

        <Tag className="left-3">Original</Tag>
        <Tag className="right-3">Graded</Tag>

        <label htmlFor={id} className="sr-only">
          Compare the original and graded frames
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-valuetext={`${value}% original on the left, ${100 - value}% graded on the right`}
          className="grade-range absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent"
        />
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <div className="flex gap-1.5">
          <Preset onClick={() => setValue(100)} on={value === 100}>Original</Preset>
          <Preset onClick={() => setValue(SPLIT)} on={value === SPLIT}>50 / 50</Preset>
          <Preset onClick={() => setValue(0)} on={value === 0}>Graded</Preset>
        </div>
        <p className="text-meta text-ink-faint">
          {pair.credit
            ? `${pair.credit.photographer} / ${pair.credit.source} — graded here for demonstration, not Omar's work`
            : pair.sourceNote}
        </p>
      </figcaption>
    </figure>
  );
}

function Tag({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-on-media backdrop-blur-sm ${className}`}
    >
      {children}
    </span>
  );
}

/** The middle preset doubles as the reset. */
function Preset({
  children,
  on,
  onClick,
}: {
  children: React.ReactNode;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`h-8 rounded-[var(--radius-control)] border px-3 text-[0.75rem] font-medium transition-colors ${
        on
          ? "border-brand bg-brand/18 text-ink"
          : "border-hairline text-ink-faint hover:border-hairline-strong hover:text-ink-muted"
      }`}
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      {children}
    </button>
  );
}
