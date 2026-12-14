import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { WorkCarousel } from "@/components/interactive/WorkCarousel";
import { ColorStories } from "@/components/sections/ColorStories";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { gradePairs } from "@/content/color-stories";
import { videos } from "@/content/videos";

/**
 * The landing page.
 *
 * A Server Component. Five islands ship client JavaScript — the header, the
 * work carousel, the hero slider, the colour section and the video showcase —
 * and nothing else.
 *
 * The development panel that used to close this page is gone. Its contents are
 * in governance/LAUNCH_BLOCKERS.md, which is where the people who can clear
 * those items will look; a visitor was never the audience for it. Nothing on
 * that list has been cleared by moving it, and every demonstration asset on
 * this page still says on screen what it is.
 */
export default function Home() {
  return (
    <>
      <span id="top" />
      <SiteHeader />

      <main id="main">
        <Hero />

        <Section id="work">
          <Reveal>
            <WorkCarousel projects={projects} />
          </Reveal>
        </Section>

        <Section id="color">
          <Reveal>
            <ColorStories pairs={gradePairs} />
          </Reveal>
        </Section>

        <Section id="video">
          <Reveal>
            <VideoShowcase items={videos} />
          </Reveal>
        </Section>

        <Section id="services" tight>
          <Services />
        </Section>

        <Section id="about">
          <About />
        </Section>

        <Section id="contact" tight>
          <Contact />
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}

/**
 * One vertical rhythm, in one place, so no section can drift from the rest.
 *
 * The scale came down in this pass: at py-14/py-20 two adjacent sections put
 * 160px of nothing between them on a laptop, which read as the page having
 * run out rather than as breathing room. `tight` is for the two rows that
 * carry their own rule or frame and so already have edges of their own.
 */
function Section({
  id,
  children,
  tight = false,
}: {
  id: string;
  children: React.ReactNode;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className={tight ? "py-7 md:py-9" : "py-12 md:py-16"}
    >
      {children}
    </section>
  );
}
