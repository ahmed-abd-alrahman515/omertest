"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/types/content";

/**
 * The hero plate, as a cinematic slider.
 *
 * WHY IT CANNOT SHIFT THE LAYOUT. The plate's height is set on the frame, not
 * by whatever is inside it. Every slide is absolutely positioned within that
 * frame and every image is `object-cover`, so a landscape still, a graded
 * frame and a 1280x680 video all occupy exactly the same box. The type column
 * beside it never moves, at any width.
 *
 * TRANSITION. Opacity and a 1.5% scale settle, 900ms, nothing else. No 3D, no
 * rotation, no slide-and-bounce: the frame is a window, and a window does not
 * perform. Reduced motion collapses the transition to a cut and stops the
 * automatic advance entirely.
 *
 * VIDEO. A video slide mounts its <video> only once it has been reached, and
 * `preload="none"` until then, so no clip is fetched during the page load. It
 * plays muted, inline and looping while it is the active slide AND the slider
 * is on screen; it pauses the moment either stops being true, which is also
 * what stops a hidden tab from decoding frames nobody is watching. If autoplay
 * is refused, or the file is missing or undecodable, the still underneath is
 * already painted and simply stays - there is no broken frame and no error.
 *
 * AUTOMATIC ADVANCE. Six seconds a slide, nine for the clip. It stops for good
 * the first time anyone uses the slider or puts focus inside it, because a
 * control that keeps moving under the person operating it is hostile. Hovering
 * only holds it - a pointer resting on a picture is not a decision, so moving
 * away lets it go on again. It also stops whenever the slider is off screen or
 * the tab is hidden.
 *
 * INPUT. Previous and next, numbered indicators, horizontal swipe, and the
 * arrow keys whenever focus is anywhere inside the slider. The buttons are
 * real buttons with real names, so the keyboard path is the same one everyone
 * else uses rather than a parallel implementation.
 */
const DWELL_STILL = 6000;
const DWELL_VIDEO = 9000;
const SWIPE = 44;

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  /** Hovering holds the slider still; moving away lets it go on again. */
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  /** Slides whose video failed to load. They fall back to the still, silently. */
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  /** Mount a <video> only for slides that have actually been reached. */
  const [reached, setReached] = useState<Record<number, boolean>>({ 0: true });

  const root = useRef<HTMLDivElement>(null);
  const videos = useRef<Record<string, HTMLVideoElement | null>>({});
  const pointer = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const active = slides[index];

  const go = useCallback(
    (next: number, byUser = true) => {
      const i = ((next % count) + count) % count;
      setIndex(i);
      setReached((r) => (r[i] ? r : { ...r, [i]: true }));
      if (byUser) setAuto(false);
    },
    [count],
  );

  /* The OS setting. Read once and kept current. */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* On screen? Off screen means no advancing and no decoding. */
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 },
    );
    io.observe(el);
    const onHidden = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  /* Automatic advance. */
  useEffect(() => {
    if (!auto || held || reduced || !visible || count < 2) return;
    const dwell = active?.video && !broken[active.id] ? DWELL_VIDEO : DWELL_STILL;
    const t = window.setTimeout(() => go(index + 1, false), dwell);
    return () => window.clearTimeout(t);
  }, [auto, held, reduced, visible, index, count, active, broken, go]);

  /* Exactly one video may be playing, and only while it is watched. */
  useEffect(() => {
    Object.entries(videos.current).forEach(([id, el]) => {
      if (!el) return;
      if (id === active?.id && visible) {
        // A rejected play() is an ordinary outcome, not an error: the browser
        // is entitled to refuse. The poster is already on screen.
        void el.play().catch(() => {});
      } else if (!el.paused) {
        el.pause();
      }
    });
  }, [index, visible, active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  if (!active) return null;

  return (
    <div
      ref={root}
      className="flex flex-col gap-3"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setAuto(false)}
    >
      <div
        role="group"
        aria-roledescription="Media slider"
        aria-label="Selected frames from Omar's working world"
        className="relative overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-surface"
        onPointerDown={(e) => {
          pointer.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = pointer.current;
          pointer.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          // Vertical intent wins: a swipe down the page must never turn into
          // a slide change.
          if (Math.abs(dx) < SWIPE || Math.abs(e.clientY - start.y) > Math.abs(dx)) return;
          go(dx < 0 ? index + 1 : index - 1);
        }}
      >
        {/* The frame. Its height is the hero's height, in every theme, at
            every width, whatever the slide happens to be. */}
        <div className="relative h-[232px] w-full sm:h-[320px] lg:h-[452px]">
          {slides.map((slide, i) => {
            const on = i === index;
            const playable = Boolean(slide.video) && !broken[slide.id] && reached[i];
            return (
              <div
                key={slide.id}
                aria-hidden={!on}
                inert={!on}
                className="absolute inset-0"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on || reduced ? "none" : "scale(1.015)",
                  transition: reduced
                    ? "none"
                    : "opacity 900ms var(--ease-out-soft), transform 900ms var(--ease-out-soft)",
                }}
              >
                <Image
                  src={slide.image.src}
                  alt={slide.image.alt}
                  width={slide.image.width}
                  height={slide.image.height}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 57vw, 100vw"
                  draggable={false}
                  className="h-full w-full object-cover"
                />

                {playable && (
                  <video
                    ref={(el) => {
                      videos.current[slide.id] = el;
                    }}
                    src={slide.video}
                    poster={slide.image.src}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    onError={() => setBroken((b) => ({ ...b, [slide.id]: true }))}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}

          {/* One scrim, bottom only, so the caption and controls stay legible
              over any slide without dulling the picture above them. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent"
          />

          <p className="pointer-events-none absolute bottom-4 left-4 text-[0.6875rem] font-medium uppercase tracking-[0.17em] text-on-media">
            {active.caption}
          </p>

          <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5">
            <Step onClick={() => go(index - 1)} label="Previous slide" back />
            <Step onClick={() => go(index + 1)} label="Next slide" />
          </div>
        </div>
      </div>

      {/* Indicators and provenance share one line under the plate: the line is
          a fixed height, so the slide note changing length cannot move the
          page either. */}
      <div className="flex min-h-[2.25rem] items-start justify-between gap-5">
        <ul className="flex shrink-0 items-center gap-1.5 pt-1.5">
          {slides.map((slide, i) => (
            <li key={slide.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "true" : undefined}
                className="group flex h-7 w-7 items-center justify-center"
              >
                <span className="sr-only">
                  {slide.caption} — slide {i + 1} of {count}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-px transition-all ${
                    i === index
                      ? "w-6 bg-brand-ink-hi"
                      : "w-3.5 bg-ink-faint/60 group-hover:bg-ink-faint"
                  }`}
                  style={{ transitionDuration: "var(--duration-hover)" }}
                />
              </button>
            </li>
          ))}
        </ul>

        <p className="max-w-[34rem] text-right text-meta text-ink-faint">
          {active.image.note}
        </p>
      </div>
    </div>
  );
}

function Step({
  onClick,
  label,
  back = false,
}: {
  onClick: () => void;
  label: string;
  back?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-on-media/25 bg-black/35 text-on-media backdrop-blur-sm transition-colors hover:border-on-media/60 hover:bg-black/55"
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      <span className="sr-only">{label}</span>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={back ? { transform: "scaleX(-1)" } : undefined}
      >
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
      </svg>
    </button>
  );
}
