import { Reveal } from "@/components/ui/Reveal";

/**
 * A single editorial row, not three cards.
 *
 * The reference treats services as a line of the page rather than a product
 * grid, and that restraint is the point: no panels, no shadows, no gradients,
 * one hairline between each item.
 */
const SERVICES = [
  {
    title: "Color Grading",
    description: "Look development and finishing in DaVinci Resolve.",
    icon: Layers,
  },
  {
    title: "Video Editing",
    description: "Story-led cuts for commercial and social formats.",
    icon: Film,
  },
  {
    title: "Video Production & Content Creation",
    description: "Camera, lighting and planning, through to final delivery.",
    icon: Camera,
  },
] as const;

export function Services() {
  return (
    <Reveal className="shell">
      <div className="grid gap-7 border-y border-hairline py-9 lg:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] lg:items-center lg:gap-10">
        <h2 className="label text-ink-faint">Services</h2>

        <ul className="grid gap-7 sm:grid-cols-3 sm:gap-0">
          {SERVICES.map(({ title, description, icon: Icon }, i) => (
            <li
              key={title}
              className={`flex items-start gap-4 sm:px-6 ${
                i > 0 ? "sm:border-l sm:border-hairline" : "sm:pl-0"
              }`}
            >
              <Icon />
              <div>
                <h3 className="text-[0.9375rem] font-medium text-ink-max">{title}</h3>
                <p className="mt-1 text-meta leading-relaxed text-ink-muted">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/* One icon language: 1.4 stroke, round joins, no fills, 26px box. */
const ico = {
  className: "h-[26px] w-[26px] shrink-0 text-brand-ink-hi",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function Layers() {
  return (
    <svg viewBox="0 0 24 24" {...ico}>
      <path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" />
      <path d="M3 12.5 12 17l9-4.5M3 17 12 21.5 21 17" />
    </svg>
  );
}

function Film() {
  return (
    <svg viewBox="0 0 24 24" {...ico}>
      <rect x="3" y="4.5" width="18" height="15" rx="1.6" />
      <path d="M7.5 4.5v15M16.5 4.5v15M3 12h18M3 8.25h4.5M3 15.75h4.5M16.5 8.25H21M16.5 15.75H21" />
    </svg>
  );
}

function Camera() {
  return (
    <svg viewBox="0 0 24 24" {...ico}>
      <path d="M3 8.5a2 2 0 0 1 2-2h2.2l1.3-2h6l1.3 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9Z" />
      <circle cx="12" cy="12.75" r="3.5" />
    </svg>
  );
}
