"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/types/content";

/**
 * Project viewer.
 *
 * Built on the native <dialog> element, so focus containment, Escape, inertness
 * of the page behind it and focus restore are the browser's job rather than
 * something re-implemented (and usually got wrong) in React.
 *
 * VIDEO. When a project carries an approved file, it mounts in the frame
 * below with the browser's own controls — play, pause, seek, volume, fullscreen
 * and picture-in-picture, all of them real and all of them keyboard-operable,
 * because they are the platform's. `preload="none"` means opening the page
 * costs nothing; the file is fetched when someone actually presses play. The
 * poster shows until then.
 *
 * Closing the dialog pauses playback. A modal that keeps talking after it is
 * dismissed is a bug, not a feature.
 *
 * When there is no approved file there is no player and no play button. The
 * dialog says plainly what is missing instead of showing a control that
 * cannot do what it promises.
 */
export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (project && !el.open) el.showModal();
    if (!project && el.open) el.close();
  }, [project]);

  const handleClose = () => {
    const v = video.current;
    if (v && !v.paused) v.pause();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) dismisses.
        if (e.target === ref.current) ref.current?.close();
      }}
      aria-label={project ? `${project.title} — project details` : undefined}
      className="
        m-auto w-[min(1100px,92vw)] max-h-[90dvh] overflow-y-auto
        bg-canvas text-ink border border-hairline-strong p-0
        backdrop:bg-black/85 backdrop:backdrop-blur-sm
        open:animate-[dialog-in_320ms_cubic-bezier(0.16,1,0.3,1)]
      "
    >
      {project && (
        <div className="relative">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center bg-canvas/70 text-ink backdrop-blur-sm transition-colors hover:bg-canvas"
          >
            <span className="sr-only">Close</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M2 2l12 12M14 2L2 14"
                stroke="currentColor"
                strokeWidth="1.25"
                fill="none"
              />
            </svg>
          </button>

          <div className="relative aspect-video w-full bg-black">
            {project.video ? (
              <video
                ref={video}
                src={project.video.src}
                poster={project.poster.src}
                controls
                playsInline
                preload="none"
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <Image
                src={project.poster.src}
                alt={project.poster.alt}
                width={project.poster.width}
                height={project.poster.height}
                sizes="(min-width: 1100px) 1100px, 92vw"
                className="h-full w-full object-cover"
              />
            )}
            {project.poster.note && !project.video && (
              <span className="absolute left-0 top-0 bg-canvas/85 px-3 py-2 text-[0.62rem] tracking-[0.12em] uppercase text-brand-ink-hi backdrop-blur-sm">
                {project.poster.note}
              </span>
            )}
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-[1.4fr_1fr] md:gap-10 md:p-9">
            <div>
              <h2
                className="font-display text-display font-extrabold text-ink"
                style={{ fontStretch: "90%" }}
              >
                {project.title}
              </h2>
              <p className="mt-4 max-w-[52ch] text-lede text-ink-muted">
                {project.description}
              </p>
            </div>

            <div className="space-y-6 md:border-l md:border-hairline md:pl-8">
              <div>
                <p className="label text-ink-faint">Role</p>
                <ul className="mt-2 space-y-1">
                  {project.roles.map((r) => (
                    <li key={r} className="text-ink">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              {project.poster.credit && (
                <div className="border-t border-hairline pt-5">
                  <p className="label text-ink-faint">Image</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Placeholder by {project.poster.credit.photographer} via{" "}
                    {project.poster.credit.source}. Not a frame from this
                    production.
                  </p>
                </div>
              )}

              {project.pending && project.pending.length > 0 && (
                <div className="border-t border-hairline pt-5">
                  <p className="label text-brand-ink-hi">Not yet available</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                    {project.pending.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
