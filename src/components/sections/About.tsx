import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";

/**
 * A short editorial introduction, not a biography page.
 *
 * There is no portrait. Generating one would misrepresent a real person, and
 * no approved photograph exists yet — so the section is text-first and says
 * what it knows. The facts trace to the CV and the developer handoff.
 */
export function About() {
  return (
    <Reveal className="shell">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <p className="label text-ink-faint">About</p>
          <h2 className="mt-3 text-section font-medium text-ink-max">
            Omar Taher
          </h2>
        </div>

        <div className="max-w-[46rem]">
          <p className="text-lede text-ink">{profile.bio[0]}</p>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">
            {profile.bio[1]}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 sm:grid-cols-4">
            {[
              ["Based in", profile.location],
              ["Experience", "5+ years"],
              ["Grading", "DaVinci Resolve, log workflows"],
              ["Camera", "Sony full-frame, S-Log"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="label text-ink-faint">{term}</dt>
                <dd className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Reveal>
  );
}
