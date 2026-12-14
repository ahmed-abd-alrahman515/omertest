import { socials } from "@/content/social";
import type { SocialLink } from "@/types/content";

/**
 * One social row, two sizes, one source of truth (content/social.ts).
 *
 * `hero` is a line of bare glyphs on a hairline rule - no circles, no filled
 * chips, nothing that competes with the two buttons above it. `footer` is the
 * same links with their handles spelled out, because a footer is where someone
 * goes looking for the address rather than for a shortcut.
 *
 * Only platforms with a real, supplied URL appear. There is no placeholder
 * icon for a platform Omar may or may not be on.
 */
export function SocialLinks({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "footer";
  className?: string;
}) {
  if (socials.length === 0) return null;

  if (variant === "footer") {
    return (
      <ul className={`space-y-2.5 ${className}`}>
        {socials.map((s) => (
          <li key={s.platform}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2.5 text-[0.8125rem] text-ink-muted transition-colors hover:text-ink"
              style={{ transitionDuration: "var(--duration-hover)" }}
            >
              <Glyph platform={s.platform} />
              <span>{s.handle}</span>
              <span className="sr-only">— {s.label}, opens in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {socials.map((s) => (
        <li key={s.platform}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer noopener"
            // 40px is the hit target; the glyph inside is 17px, so the row
            // reads as type rather than as a strip of buttons.
            className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink"
            style={{ transitionDuration: "var(--duration-hover)" }}
          >
            <Glyph platform={s.platform} />
            <span className="sr-only">{s.label} — opens in a new tab</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* One icon language, shared with Services: 1.4 stroke, round joins, no fills. */
function Glyph({ platform }: { platform: SocialLink["platform"] }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-[17px] w-[17px] shrink-0",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (platform === "instagram") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7.4 10.2v7M7.4 7.1v.1M11.4 17v-7M11.4 13.1c0-1.6.9-2.6 2.3-2.6 1.4 0 2.3.9 2.3 2.6V17" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.4" />
      <path d="m3.2 6.6 8.8 6 8.8-6" />
    </svg>
  );
}
