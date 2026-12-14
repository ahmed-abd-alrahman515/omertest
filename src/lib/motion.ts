"use client";

import { useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One place where GSAP is registered, so plugins are never double-registered
 * and components do not each reach for the global.
 */
let registered = false;
export function registerGsap(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export const QUERY_REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Reads the OS setting and keeps up if the viewer changes it mid-session.
 *
 * useSyncExternalStore rather than useEffect + setState: a media query IS an
 * external store, and subscribing to it this way avoids the cascading render
 * that calling setState in an effect body produces.
 *
 * The server snapshot is `true` — no motion. Rendering the still state first
 * means someone who has asked for reduced motion never gets a frame of the
 * animated one.
 */
function subscribe(callback: () => void): () => void {
  const mq = window.matchMedia(QUERY_REDUCED_MOTION);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY_REDUCED_MOTION).matches;
}

function getServerSnapshot(): boolean {
  return true;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Cinematic easing shared by GSAP and CSS, so nothing feels out of family. */
export const EASE = "power3.out";
export const EASE_SOFT = "power2.out";

export { gsap, ScrollTrigger };
