"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/types/content";
import { isPublic } from "@/types/content";
import { ProjectDialog } from "./ProjectDialog";

/**
 * Selected Work, laid out as in the approved reference: a short intro column
 * on the left with the two controls, a horizontal run of project cards on the
 * right.
 *
 * The scroller is a real scroll container, so wheel, trackpad, touch and the
 * scrollbar all work for free and snapping is the browser's job. On top of
 * that it adds, and this file is where each is implemented:
 *
 *   - Previous / Next, which move exactly one card and disable at the ends
 *   - pointer dragging, with a threshold so a drag never fires a click
 *   - arrow keys, Home and End when the strip has focus
 *   - an active index that follows whatever moved the scroller
 *
 * Cards are sized so the strip always carries more than it shows. An earlier
 * pass used 21.5rem cards, which left 90px of travel at 1440 — the arrows were
 * enabled but moved almost nothing, which is worse than not having them. At
 * 26rem the strip holds a card's worth of overflow, so a press goes somewhere
 * and the photography is larger into the bargain.
 *
 * There is no play control. No project has an approved video, and a play
 * triangle that opens a dialog instead of playing something is a lie about
 * what the control does. The whole card opens the project.
 */
export function WorkCarousel({ projects }: { projects: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [bounds, setBounds] = useState({ start: true, end: false });
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const step = useCallback(() => {
    const el = scroller.current;
    if (!el) return 0;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    return first.getBoundingClientRect().width + gap;
  }, []);

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const s = step();
    if (s > 0) setIndex(Math.round(el.scrollLeft / s));
    setBounds({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2,
    });
  }, [step]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const go = useCallback(
    (dir: -1 | 1 | "start" | "end") => {
      const el = scroller.current;
      if (!el) return;
      const s = step();
      const left =
        dir === "start"
          ? 0
          : dir === "end"
            ? el.scrollWidth
            : el.scrollLeft + dir * s;
      el.scrollTo({ left, behavior: "smooth" });
    },
    [step],
  );

  /* ---- pointer dragging -------------------------------------------------
     Tracked by hand rather than with a library: we need the distance anyway,
     to decide whether the gesture that just ended was a drag or a click. */
  const drag = useRef({ active: false, x: 0, left: 0, moved: 0 });

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return; // native touch scrolling is better
    const el = scroller.current;
    if (!el) return;
    drag.current = { active: true, x: e.clientX, left: el.scrollLeft, moved: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = scroller.current;
    if (!el || !drag.current.active) return;
    const dx = e.clientX - drag.current.x;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    if (drag.current.moved > 6) {
      el.scrollLeft = drag.current.left - dx;
      el.setPointerCapture?.(e.pointerId);
    }
  };

  const endDrag = () => {
    drag.current.active = false;
    window.setTimeout(() => (drag.current.moved = 0), 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map = { ArrowRight: 1, ArrowLeft: -1, Home: "start", End: "end" } as const;
    const dir = map[e.key as keyof typeof map];
    if (dir === undefined) return;
    e.preventDefault();
    go(dir);
  };

  return (
    <>
      <div className="shell grid gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div>
          <p className="label text-ink-faint">Selected Work</p>
          <h2 className="mt-3 text-section font-medium text-ink-max">
            Recent
            <br className="hidden lg:block" /> Projects
          </h2>
          <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-relaxed text-ink-muted">
            A selection of color grading and editing projects for brands,
            commercials and creators.
          </p>

          <div className="mt-6 flex gap-2.5">
            <StripButton label="Previous project" disabled={bounds.start} onClick={() => go(-1)} flip />
            <StripButton label="Next project" disabled={bounds.end} onClick={() => go(1)} />
          </div>

          <p aria-live="polite" className="sr-only">
            {`Project ${Math.min(index + 1, projects.length)} of ${projects.length}`}
          </p>
        </div>

        <div
          ref={scroller}
          onScroll={measure}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          role="group"
          aria-label="Projects, scrollable"
          tabIndex={0}
          className="scroll-x-clean -mx-[clamp(1.25rem,0.55rem+2.8vw,4.5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[clamp(1.25rem,0.55rem+2.8vw,4.5rem)] pb-1 lg:mx-0 lg:px-0"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              active={i === index}
              onOpen={() => {
                if (drag.current.moved > 6) return;
                setOpenProject(project);
              }}
            />
          ))}
        </div>
      </div>

      <ProjectDialog
        project={openProject}
        onClose={() => setOpenProject(null)}
      />
    </>
  );
}

function ProjectCard({
  project,
  active,
  onOpen,
}: {
  project: Project;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative w-[min(82vw,26rem)] shrink-0 snap-start overflow-hidden rounded-[var(--radius-frame)] border text-left transition-colors ${
        active ? "border-hairline-strong" : "border-hairline"
      }`}
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      <Image
        src={project.poster.src}
        alt={project.poster.alt}
        width={project.poster.width}
        height={project.poster.height}
        sizes="(min-width: 1024px) 26rem, 82vw"
        draggable={false}
        className="h-[15.5rem] w-full object-cover transition-transform group-hover:scale-[1.035]"
        style={{ transitionDuration: "var(--duration-hover)" }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/72 to-transparent px-4 pb-3.5 pt-14">
        <p className="text-[0.9375rem] font-medium text-on-media">{project.title}</p>
        <p className="mt-0.5 text-meta text-on-media-muted">
          {project.roles.join(" · ")}
        </p>
      </div>

      {!isPublic(project) && (
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/72 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-on-media backdrop-blur-sm">
          {project.approval === "demo_placeholder" ? "Demo" : "Placeholder"}
        </span>
      )}
    </button>
  );
}

function StripButton({
  label,
  disabled,
  onClick,
  flip = false,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-10 w-11 items-center justify-center rounded-[var(--radius-control)] border border-hairline-strong text-ink transition-colors enabled:hover:border-brand enabled:hover:text-brand-ink-hi disabled:opacity-35"
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      <span className="sr-only">{label}</span>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`h-4 w-4 ${flip ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
      </svg>
    </button>
  );
}
