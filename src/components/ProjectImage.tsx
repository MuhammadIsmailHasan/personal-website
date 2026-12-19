import Image from "next/image";
import type { ProjectImage as ProjectImageData } from "@/content/site";

type Props = { image: ProjectImageData; sizes: string; className?: string; compact?: boolean };

// Compact diagrams keep their mobile size on every screen, for the narrow panel column.
function sized(classes: string, compact: boolean) {
  return compact ? classes.split(" ").filter((c) => !c.startsWith("lg:")).join(" ") : classes;
}

export function ProjectImage({ image, sizes, className = "", compact = false }: Props) {
  const frame = `relative overflow-hidden rounded-medium ${className}`;

  if (image.kind === "screenshot") {
    return (
      <div className={frame}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    );
  }

  return (
    <div role="img" aria-label={image.alt} className={`${frame} grid place-items-center bg-surface-tag`}>
      {image.diagram === "sso" && <SsoDiagram compact={compact} />}
      {image.diagram === "sipma" && <SipmaDiagram compact={compact} />}
      {image.diagram === "handbook" && <HandbookDiagram compact={compact} />}
    </div>
  );
}

const box =
  `rounded-small bg-surface-card liquid-control px-space-xs py-space-xs text-small text-text-primary lg:rounded-medium lg:px-space-lg lg:py-space-sm lg:text-title`;
const accentBox =
  `rounded-small bg-text-accent liquid-control px-space-xs py-space-xs text-small text-text-on-dark lg:rounded-medium lg:px-space-lg lg:py-space-sm lg:text-title`;
const connector = "h-size-timeline-line w-space-xs bg-border-timeline lg:w-space-xl";

function SsoDiagram({ compact }: { compact: boolean }) {
  const s = (classes: string) => sized(classes, compact);
  const app = (name: string, side: "left" | "right") => (
    <div className={`flex items-center ${side === "right" ? "flex-row-reverse" : ""}`}>
      <span className={s(box)}>{name}</span>
      <span className={s(connector)} />
    </div>
  );
  return (
    <div aria-hidden="true" className="flex items-center">
      <div className={s("flex flex-col gap-space-sm lg:gap-space-lg")}>
        {app("App 1", "left")}
        {app("App 2", "left")}
      </div>
      <span className={s("self-stretch rounded-medium bg-text-accent liquid-control px-space-md text-title text-text-on-dark lg:px-space-xl lg:text-heading")}>
        <span className="flex h-full items-center">SSO</span>
      </span>
      <div className={s("flex flex-col gap-space-sm lg:gap-space-lg")}>
        {app("App 3", "right")}
        {app("App 4", "right")}
      </div>
    </div>
  );
}

function SipmaDiagram({ compact }: { compact: boolean }) {
  const s = (classes: string) => sized(classes, compact);
  return (
    <div aria-hidden="true" className="flex items-center">
      <span className={s(box)}>Recorded</span>
      <span className={s(connector)} />
      <span className={s(box)}>Assigned</span>
      <span className={s(connector)} />
      <span className={s(accentBox)}>Notified</span>
    </div>
  );
}

function HandbookDiagram({ compact }: { compact: boolean }) {
  const s = (classes: string) => sized(classes, compact);
  const steps = [
    { name: "Learn", progress: "w-full", done: true },
    { name: "Design", progress: "w-3/5", done: true },
    { name: "Practice", progress: "w-0", done: false },
  ];
  return (
    <div
      aria-hidden="true"
      className={s(`grid w-3/4 grid-cols-diagram-row items-center gap-x-space-sm gap-y-space-xs rounded-medium bg-surface-card liquid-card p-space-md lg:gap-x-space-lg lg:gap-y-space-md lg:p-space-xl`)}
    >
      {steps.map((step) => (
        <div key={step.name} className="contents">
          <span
            className={`${s("size-size-timeline-dot rounded-full lg:size-space-lg")} ${step.done ? "bg-text-accent" : "bg-surface-tag"}`}
          />
          <span className={s("text-label lg:text-title")}>{step.name}</span>
          <span className={s("h-space-xs w-full bg-surface-tag lg:h-space-sm")}>
            <span className={`block h-full bg-text-accent ${step.progress}`} />
          </span>
        </div>
      ))}
    </div>
  );
}
