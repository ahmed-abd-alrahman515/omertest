"use client";

import { useCallback } from "react";

/**
 * Dark / light switch.
 *
 * The visible state is decided by CSS from `html[data-theme]`, not by React
 * state, so the server and the client always render the same markup and there
 * is nothing to hydrate. The pre-paint script in layout.tsx has already set
 * the attribute by the time this paints, so the button never shows the wrong
 * icon and the page never flashes the wrong theme.
 *
 * The accessible name names the DESTINATION ("Switch to light mode"), because
 * that is what pressing it does. Both names are in the markup; the one for the
 * current theme is `display: none`, and display-none content is excluded from
 * the accessible name, so a screen reader hears exactly one.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";

    // Colour the change in, but only on a real press — the attribute is absent
    // on load, so the first paint is never animated.
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reduced) {
      root.setAttribute("data-theme-transition", "");
      window.setTimeout(
        () => root.removeAttribute("data-theme-transition"),
        280,
      );
    }

    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ot-theme", next);
    } catch {
      // Private mode or storage disabled: the switch still works for this
      // visit, it just will not be remembered. Not worth telling anyone.
    }

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#FFFEF9" : "#000000");
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      className={
        "inline-flex items-center justify-center rounded-[var(--radius-control)] " +
        "border border-hairline text-ink-muted transition-colors " +
        "hover:border-hairline-strong hover:text-ink " +
        className
      }
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      <Sun />
      <Moon />
      <span className="sr-only theme-when-dark">Switch to light mode</span>
      <span className="sr-only theme-when-light">Switch to dark mode</span>
    </button>
  );
}

const ICON = "h-[1.0625rem] w-[1.0625rem] shrink-0";

function Sun() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`${ICON} theme-when-dark`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <circle cx="10" cy="10" r="3.6" />
      <path d="M10 1.9v1.8M10 16.3v1.8M3.27 3.27l1.27 1.27M15.46 15.46l1.27 1.27M1.9 10h1.8M16.3 10h1.8M3.27 16.73l1.27-1.27M15.46 4.54l1.27-1.27" />
    </svg>
  );
}

function Moon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`${ICON} theme-when-light`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16.2 12.3A6.9 6.9 0 0 1 7.7 3.8a6.9 6.9 0 1 0 8.5 8.5Z" />
    </svg>
  );
}
