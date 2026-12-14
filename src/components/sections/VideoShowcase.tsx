"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { VideoItem } from "@/types/content";
import { VideoDialog } from "@/components/interactive/VideoDialog";

/**
 * STORIES IN MOTION — editing and production, which the page previously only
 * claimed in a services line.
 *
 * STRUCTURE, and why it is not another carousel. One featured frame with a
 * short list beside it: choosing from the list changes what is featured, and
 * the featured frame is the only large thing in the section. Selected Work
 * scrolls; this does not. Two scrollers in one page is a tic.
 *
 * BOTH ASPECTS, NEITHER CROPPED. The featured frame is a fixed-height mat.
 * A landscape piece fills it; a vertical piece is centred inside it at its own
 * 9:16, with the mat visible either side. Nothing is cropped to fit a frame it
 * was not shot for, and because the mat's height never changes, switching
 * between a landscape and a vertical piece does not move the page.
 *
 * THE PREVIEW IS REAL, AND SO IS THE PLAY CONTROL. The featured frame runs the
 * actual clip, muted and looping, while it is on screen; it pauses when the
 * section is scrolled away or the tab is hidden. The play control opens the
 * full player - it is not a decorative triangle over a still. Reduced motion
 * suppresses the preview entirely and leaves the poster, so the section is
 * still a page of photographs rather than a page of nothing.
 */
export function VideoShowcase({ items }: { items: VideoItem[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<VideoItem | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [broken, setBroken] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLVideoElement>(null);

  const item = items[active];

  const select = useCallback((i: number) => {
    setActive(i);
    setBroken(false);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.3 },
    );
    io.observe(el);
    const onHidden = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  /* The preview plays only while watched, and never while the full player is
     open — two copies of one clip running at once is nobody's intention. */
  useEffect(() => {
    const v = preview.current;
    if (!v) return;
    if (visible && !open && !reduced) {
      void v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  }, [visible, open, reduced, active]);

  if (!item) return null;

  const vertical = item.orientation === "vertical";

  return (
    <div ref={root} className="shell">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="label text-ink-faint">Video Editing &amp; Production</p>
          <h2 className="mt-3 text-section font-medium text-ink-max">
            Stories in Motion
          </h2>
        </div>
        <p className="max-w-[30rem] text-[0.9375rem] leading-relaxed text-ink-muted">
          From concept to final edit — engaging visual content for brands and
          creators, cut for the screen it will be watched on.
        </p>
      </div>

      <div className="mt-9 grid gap-x-9 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:items-start">
        {/* The featured frame. Fixed height, so the mat is the thing that
            changes shape, never the layout. */}
        <div>
          <div className="relative flex h-[16rem] items-center justify-center overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-surface sm:h-[22rem] lg:h-[27rem]">
            <div
              className={`relative h-full ${vertical ? "aspect-[9/16]" : "w-full"}`}
            >
              <Image
                key={`${item.id}-poster`}
                src={item.poster.src}
                alt={item.poster.alt}
                width={item.poster.width}
                height={item.poster.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-full w-full object-cover"
              />
              {!reduced && !broken && (
                <video
                  key={item.id}
                  ref={preview}
                  src={item.src}
                  poster={item.poster.src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  tabIndex={-1}
                  onError={() => setBroken(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 to-transparent"
            />

            <button
              type="button"
              onClick={() => setOpen(item)}
              className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2.5 rounded-[var(--radius-control)] bg-brand px-5 text-[0.875rem] font-medium text-on-brand transition-colors hover:bg-brand-hover"
              style={{ transitionDuration: "var(--duration-hover)" }}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M4.5 2.8 13 8l-8.5 5.2z" />
              </svg>
              Play
              <span className="sr-only">{item.title}, with full controls</span>
            </button>

            <span className="pointer-events-none absolute bottom-6 right-4 text-[0.6875rem] font-medium uppercase tracking-[0.17em] text-on-media">
              {vertical ? "9:16" : "16:9"}
            </span>
          </div>

          <div className="mt-4">
            <h3 className="text-[1.0625rem] font-medium text-ink-max">
              {item.title}
            </h3>
            <p className="mt-1.5 max-w-[52ch] text-[0.875rem] leading-relaxed text-ink-muted">
              {item.summary}
            </p>
          </div>
        </div>

        {/* The list. A horizontal card each, so a 9:16 piece shows its whole
            frame at a size that does not run the column off the page. */}
        <ul className="flex flex-col gap-2.5">
          {items.map((v, i) => (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === active}
                className={`group flex w-full items-center gap-4 rounded-[var(--radius-frame)] border p-2.5 text-left transition-colors ${
                  i === active
                    ? "border-brand bg-surface"
                    : "border-hairline hover:border-hairline-strong hover:bg-surface"
                }`}
                style={{ transitionDuration: "var(--duration-hover)" }}
              >
                <span
                  className={`block shrink-0 overflow-hidden rounded-[0.4rem] ${
                    v.orientation === "vertical" ? "w-[3.25rem]" : "w-[6.5rem]"
                  }`}
                >
                  <Image
                    src={v.poster.src}
                    alt=""
                    width={v.poster.width}
                    height={v.poster.height}
                    sizes="110px"
                    className={`block w-full object-cover transition-opacity ${
                      i === active ? "opacity-100" : "opacity-65 group-hover:opacity-90"
                    }`}
                    style={{ transitionDuration: "var(--duration-hover)" }}
                  />
                </span>

                <span className="min-w-0">
                  <span
                    className={`block text-[0.875rem] font-medium transition-colors ${
                      i === active ? "text-ink-max" : "text-ink-muted group-hover:text-ink"
                    }`}
                    style={{ transitionDuration: "var(--duration-hover)" }}
                  >
                    {v.title}
                  </span>
                  <span className="mt-1 block text-meta text-ink-faint">
                    {v.orientation === "vertical" ? "Vertical · 9:16" : "Landscape · 16:9"}
                  </span>
                  <span className="sr-only">
                    {v.summary} Show this clip in the featured frame.
                  </span>
                </span>
              </button>
            </li>
          ))}

          {/* The column's foot. The provenance of whatever is featured lives
              here rather than beside the title, so the caption under the frame
              stays about the work and this column has a bottom edge instead of
              trailing off. */}
          {item.note && (
            <li className="mt-2 border-t border-hairline pt-4">
              <p className="text-meta leading-relaxed text-ink-faint">
                {item.note}
                {item.poster.credit && (
                  <>
                    {" "}
                    {item.poster.credit.photographer} / {item.poster.credit.source}.
                  </>
                )}
              </p>
            </li>
          )}
        </ul>
      </div>

      <VideoDialog item={open} onClose={() => setOpen(null)} />
    </div>
  );
}
