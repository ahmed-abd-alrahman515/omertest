"use client";

import { useEffect, useRef } from "react";
import type { VideoItem } from "@/types/content";

/**
 * The full player.
 *
 * Built on the native <dialog>, so Escape, focus containment, inertness of the
 * page behind it and focus restored to the control that opened it are the
 * browser's work rather than something re-implemented here and got subtly
 * wrong. The close button is visible and 44px.
 *
 * The player is a plain <video controls>: play, pause, seek, volume, mute,
 * fullscreen and picture-in-picture are the platform's own, which is why they
 * are complete and keyboard-operable. It opens muted - a page never makes a
 * sound the visitor did not ask for - and the control to unmute is right
 * there.
 *
 * Closing pauses playback and returns the clip to its start. A dialog that
 * keeps playing after it is dismissed is a bug.
 */
export function VideoDialog({
  item,
  onClose,
}: {
  item: VideoItem | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (item && !el.open) el.showModal();
    if (!item && el.open) el.close();
  }, [item]);

  const handleClose = () => {
    const v = video.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    onClose();
  };

  const vertical = item?.orientation === "vertical";

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      aria-label={item ? `${item.title} — player` : undefined}
      className="
        m-auto max-h-[92dvh] w-[min(1000px,94vw)] overflow-y-auto overscroll-contain
        rounded-[var(--radius-frame)] border border-hairline-strong bg-canvas p-0 text-ink
        backdrop:bg-black/88 backdrop:backdrop-blur-sm
        open:animate-[dialog-in_320ms_var(--ease-out-soft)]
      "
    >
      {item && (
        <div className="relative">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-2.5 top-2.5 z-10 flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] bg-black/55 text-on-media backdrop-blur-sm transition-colors hover:bg-black/80"
            style={{ transitionDuration: "var(--duration-hover)" }}
          >
            <span className="sr-only">Close player</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>

          <div className="flex items-center justify-center bg-black">
            <video
              key={item.id}
              ref={video}
              src={item.src}
              poster={item.poster.src}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              className={
                vertical
                  ? "max-h-[70dvh] w-auto max-w-full"
                  : "h-auto w-full max-h-[70dvh]"
              }
            />
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8">
            <div>
              <h2 className="text-banner font-medium text-ink-max">{item.title}</h2>
              <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed text-ink-muted">
                {item.summary}
              </p>
              {item.roles.length > 0 && (
                <p className="mt-3 text-[0.8125rem] text-ink">
                  {item.roles.join(" · ")}
                </p>
              )}
            </div>

            {item.note && (
              <p className="max-w-[26rem] border-t border-hairline pt-4 text-meta leading-relaxed text-ink-faint sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                {item.note}
                {item.poster.credit && (
                  <>
                    {" "}
                    {item.poster.credit.photographer} / {item.poster.credit.source}.
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
