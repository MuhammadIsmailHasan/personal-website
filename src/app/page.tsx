import { Banner } from "@/components/Banner";
import { Navigation } from "@/components/Navigation";
import { Projects } from "@/components/Projects";
import { Contact, Education, Experience, Skills } from "@/components/Sections";

// Decorative glows, alternating lavender and blue down the page, behind the panels.
const glows = [
  "top-0 right-0 w-3/4 h-1/6 bg-background-glow-lavender",
  "top-1/6 left-0 w-3/4 h-1/4 bg-background-glow-blue",
  "top-2/5 right-0 w-3/4 h-1/4 bg-background-glow-lavender",
  "top-2/3 left-0 w-3/4 h-1/4 bg-background-glow-blue",
];

export default function Home() {
  return (
    <div id="top" className="relative isolate overflow-x-clip px-layout-page-margin pt-space-md pb-space-xl">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {glows.map((glow) => (
          <span key={glow} className={`absolute rounded-full blur-glow ${glow}`} />
        ))}
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-space-md focus:left-space-md focus:z-20 focus:rounded-medium focus:bg-surface-solid focus:px-space-lg focus:py-space-sm focus:text-label focus-ring"
      >
        Skip to main content
      </a>

      {/* Fades out content that scrolls into the gap above the navigation card. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-10 h-space-xl bg-linear-to-b from-background-start from-50% to-transparent"
      />
      <Navigation />
      <div className="mx-auto mt-layout-section-gap max-w-content">
        <main id="main" tabIndex={-1} className="flex flex-col gap-layout-section-gap outline-none">
          <Banner />
          <Projects />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}
