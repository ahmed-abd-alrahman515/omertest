import Link from "next/link";

/**
 * Two button voices, and only two.
 *
 * `solid` is the brand fill — one per view, for the single most important
 * action. Its label is `on-brand`, which stays cream in both themes because
 * the fill is #745843 in both: 6.46:1, AA at body size.
 *
 * `quiet` is a text action with a rule under it. It carries an arrow because
 * it moves you somewhere; the solid button does not, unless it leaves the page.
 *
 * Both are 44px tall, which clears the WCAG 2.2 24px minimum with room to
 * spare and matches the comfortable touch target on mobile.
 */
type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "quiet";
  icon?: React.ReactNode;
  className?: string;
};

export function Button({ href, children, variant = "solid", icon, className = "" }: Props) {
  const base =
    "group inline-flex h-11 items-center gap-2.5 text-[0.875rem] font-medium transition-colors";

  if (variant === "quiet") {
    return (
      <Link
        href={href}
        className={`${base} border-b border-hairline-strong pb-0.5 text-ink hover:border-brand-ink hover:text-brand-ink-hi ${className}`}
        style={{ transitionDuration: "var(--duration-hover)" }}
      >
        {children}
        <Arrow />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`${base} rounded-[var(--radius-control)] bg-brand px-5 text-on-brand hover:bg-brand-hover ${className}`}
      style={{ transitionDuration: "var(--duration-hover)" }}
    >
      {icon}
      {children}
    </Link>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
      style={{ transitionDuration: "var(--duration-hover)" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
