"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, type Project } from "@/content/site";
import { ProjectImage } from "./ProjectImage";
import { ButtonLink, buttonStyles, cardHover, Section, TagList } from "./ui";

const PARAM = "project";

function projectFromUrl(): string | null {
  const slug = new URLSearchParams(window.location.search).get(PARAM);
  return projects.some((project) => project.slug === slug) ? slug : null;
}

function urlFor(slug: string | null) {
  const params = new URLSearchParams(window.location.search);
  if (slug) params.set(PARAM, slug);
  else params.delete(PARAM);
  const query = params.toString();
  return `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
}

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  // True when this page added the history entry, so closing can go back.
  const pushed = useRef(false);

  useEffect(() => {
    // The address is only known in the browser, so read it after the first render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenSlug(projectFromUrl());
    function onPopState() {
      pushed.current = false;
      setOpenSlug(projectFromUrl());
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (openSlug && !element.open) {
      element.showModal();
      // Start on the title, so the panel is announced and no button looks pressed.
      element.querySelector<HTMLElement>("#project-panel-title")?.focus();
    }
    if (!openSlug && element.open) element.close();
  }, [openSlug]);

  const open = useCallback((event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    event.preventDefault();
    window.history.pushState({ [PARAM]: slug }, "", urlFor(slug));
    pushed.current = true;
    setOpenSlug(slug);
  }, []);

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, "", urlFor(null));
      setOpenSlug(null);
    }
  }, []);

  const current = projects.find((project) => project.slug === openSlug);

  return (
    <Section id="projects" number="01" title="Projects">
      <ul className="grid gap-space-lg lg:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} className={index === 0 ? "lg:col-span-2" : ""}>
            <ProjectCard project={project} featured={index === 0} onReadMore={open} />
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="project-panel-title"
        onClose={() => openSlug && close()}
        onClick={(event) => event.target === dialog.current && close()}
        className="dialog-panel m-auto overflow-y-auto rounded-xlarge bg-surface-solid text-text-primary liquid-panel"
      >
        {current && <ProjectPanel project={current} onClose={close} />}
      </dialog>
    </Section>
  );
}

type CardProps = {
  project: Project;
  featured: boolean;
  onReadMore: (event: MouseEvent<HTMLAnchorElement>, slug: string) => void;
};

function ProjectCard({ project, featured, onReadMore }: CardProps) {
  const secondLink = project.links[0];
  return (
    <article
      className={`liquid-card rounded-large bg-surface-card flex h-full flex-col gap-space-lg p-space-sm ${cardHover} ${featured ? "lg:flex-row lg:items-center" : ""}`}
    >
      <ProjectImage
        image={project.image}
        sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 560px, 100vw"}
        className={`h-size-project-image w-full shrink-0 ${featured ? "lg:h-size-featured-image-height lg:w-size-featured-image-width" : ""}`}
      />
      <div className="flex flex-1 flex-col gap-space-md px-space-sm pb-space-sm">
        <div className="flex flex-col gap-space-xs">
          <h3 className="text-title">{project.title}</h3>
          <p className="text-body text-text-secondary">{project.description}</p>
        </div>
        <TagList items={project.tags} />
        <div className="mt-auto flex flex-col gap-space-sm lg:flex-row">
          <ButtonLink
            href={`?${PARAM}=${project.slug}`}
            aria-haspopup="dialog"
            onClick={(event) => onReadMore(event, project.slug)}
          >
            Read more<span className="sr-only"> about {project.title}</span>
          </ButtonLink>
          {secondLink && (
            <ButtonLink href={secondLink.href} variant="secondary">
              {secondLink.label}
              <span className="sr-only"> of {project.title}</span>
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectPanel({ project, onClose }: { project: Project; onClose: () => void }) {
  const parts = [
    { heading: "Overview", points: project.overview },
    { heading: "How it works", points: project.howItWorks },
    { heading: project.outcomeLabel, points: project.outcome },
  ];

  return (
    <div className="flex flex-col gap-space-lg p-space-lg lg:p-space-2xl">
      <div className="sticky top-0 z-10 -mx-space-lg -mt-space-lg flex items-center justify-between gap-space-md bg-surface-solid px-space-lg pt-space-lg pb-space-xs lg:-mx-space-2xl lg:-mt-space-2xl lg:px-space-2xl lg:pt-space-2xl lg:pb-space-sm">
        <h2 id="project-panel-title" tabIndex={-1} className="text-title outline-none">
          {project.title}
        </h2>
        <button type="button" onClick={onClose} className={buttonStyles.secondary}>
          Close
        </button>
      </div>

      <div className="flex flex-col gap-space-lg lg:flex-row lg:items-start lg:gap-space-xl">
        <div className="contents lg:flex lg:w-size-panel-media lg:shrink-0 lg:flex-col lg:gap-space-md">
          <ProjectImage
            image={project.image}
            sizes="(min-width: 1024px) 400px, 100vw"
            compact
            className="order-1 h-size-panel-image w-full shrink-0 lg:order-none"
          />
          <TagList items={project.tags} className="order-3 lg:order-none" />
          {project.links.length > 0 && (
            <ul className="order-4 flex flex-col gap-space-sm lg:order-none lg:flex-row lg:flex-wrap">
              {project.links.map((link, index) => (
                <li key={link.href} className="flex flex-col">
                  <ButtonLink href={link.href} variant={index === 0 ? "primary" : "secondary"}>
                    {link.label}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="order-2 flex flex-col gap-space-md lg:order-none lg:flex-1">
          {parts.map((part) => (
            <div key={part.heading} className="flex flex-col gap-space-2xs">
              <h3 className="text-label">{part.heading}</h3>
              <ul className="flex list-disc flex-col gap-space-2xs pl-space-lg text-body text-text-secondary">
                {part.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
