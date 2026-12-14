import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

/**
 * DM Sans. Chosen by rendered comparison against the approved reference, not
 * by preference: the reference sets its hero as an upright line followed by a
 * true italic one, and Manrope — the other close candidate — ships no italic
 * at all, so it could not set that line without a faked oblique. DM Sans has a
 * real italic, a geometric skeleton with humanist warmth, and a variable
 * weight axis, so one download covers nav, body and headings.
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Omar Taher — Commercial Colorist, Video Producer, Cinematographer",
  description:
    "Cairo-based commercial colorist, video producer and cinematographer. Cinematic color, storytelling and production for brands, commercials and film.",
  // No canonical, Open Graph image or sitemap until a deployment URL is
  // confirmed — inventing one would publish a dead address.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#FFFEF9" },
  ],
  // Zoom is never disabled.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <head>
        {/*
          Runs before first paint, and must stay in <head> and stay
          synchronous: it decides the theme, so anything that defers it would
          show the wrong colours for a frame.

          Theme: a stored choice wins; with none, the operating system's
          setting decides. With JavaScript off no attribute is set and the
          page is dark, which is this project's documented default.

          Motion: sets data-motion="on" on <html> only when
          JavaScript is running AND reduced motion is NOT requested, so the
          from-states in globals.css simply never apply otherwise. No JS, or
          reduced motion, means every element is visible from the first paint
          rather than hidden waiting for an animation that will not come.

          It writes a data attribute, not className: className is a prop React
          renders, so mutating it before hydration is a genuine server/client
          mismatch and React says so. suppressHydrationWarning covers the
          attribute this script adds, and nothing else on the element.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;"+
              "var m=localStorage.getItem('ot-theme');"+
              "d.setAttribute('data-theme',(m==='light'||m==='dark')?m:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));"+
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-motion','on');"+
              "var s=document.createElement('style');s.id='pre-anim';s.textContent='[data-anim]{opacity:0}';document.head.appendChild(s)}"+
              "}catch(e){}",
          }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-canvas focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
