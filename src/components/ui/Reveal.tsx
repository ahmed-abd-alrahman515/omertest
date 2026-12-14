"use client";

import { useEffect, useRef, useState } from "react";

/**
 * One gentle entrance, reused everywhere.
 *
 * The element rises 14px and fades in once, when it first comes into view.
 * That is the whole vocabulary: no per-section variation, no staggered
 * cascades beyond a two-step delay, nothing that replays on scroll back.
 *
 * The from-state lives in globals.css under `.js-motion`, a class the
 * pre-paint script in layout.tsx adds only when JavaScript is running and
 * reduced motion is NOT requested. So with JS off, or reduced motion on, the
 * content is simply visible — it is never left hidden waiting for an
 * animation that will not arrive.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  /** 0, 1, 2 or 3 — a beat, not a cascade. */
  delay?: 0 | 1 | 2 | 3;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // No observer (very old engine): show it rather than leave it hidden.
    // Deferred by a frame so this is not a synchronous setState in an effect.
    if (!("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-in" : ""} ${delay ? `d${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}
