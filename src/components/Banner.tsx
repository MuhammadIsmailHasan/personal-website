import { profile } from "@/content/site";
import { GlassStackArt } from "./GlassStackArt";
import { ButtonLink } from "./ui";

const layers = [
  { name: "Interface", tools: "React, Next.js" },
  { name: "API", tools: "Flask, FastAPI, Laravel" },
  { name: "Database", tools: "PostgreSQL, MySQL" },
];

export function Banner() {
  return (
    <section
      aria-labelledby="banner-heading"
      className="liquid-panel rounded-xlarge bg-surface-panel flex flex-col gap-space-lg p-layout-panel-padding lg:flex-row lg:items-center"
    >
      <div className="flex flex-col gap-space-lg lg:flex-1">
        <p className="text-small text-text-accent">{profile.location}</p>
        <div className="flex flex-col gap-space-xs">
          <h1 id="banner-heading" className="text-display">
            {profile.name}
          </h1>
          <p className="text-role text-gradient-role">{profile.role}</p>
        </div>
        <p className="text-body-large text-text-secondary">{profile.summary}</p>
        <div className="flex flex-col gap-space-sm lg:flex-row">
          <ButtonLink href="#projects">View projects</ButtonLink>
          {profile.cvPath && (
            <ButtonLink href={profile.cvPath} variant="secondary" download>
              Download CV
            </ButtonLink>
          )}
        </div>
      </div>

      <figure className="-ml-space-md flex lg:ml-0">
        <GlassStackArt className="h-auto w-size-glass-stack shrink-0" />
        <figcaption className="-ml-space-sm flex flex-col justify-evenly lg:-ml-space-2xl">
          <span className="sr-only">The layers I build:</span>
          <ul className="contents">
            {layers.map((layer) => (
              <li key={layer.name} className="flex items-center gap-space-sm">
                <span
                  aria-hidden="true"
                  className="hidden h-(--border-width) w-space-xl bg-border-timeline lg:block"
                />
                <span className="flex flex-col">
                  <span className="text-label">{layer.name}</span>
                  <span className="text-small text-text-secondary">{layer.tools}</span>
                </span>
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </section>
  );
}
