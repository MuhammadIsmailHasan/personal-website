import type { ComponentProps, ReactNode } from "react";

const buttonBase =
  "inline-flex min-h-size-control cursor-pointer items-center justify-center rounded-medium px-space-lg py-space-sm text-label liquid-lens transition-quick focus-ring";

export const buttonStyles = {
  primary: `${buttonBase} liquid-control-strong bg-surface-card font-strong text-text-primary hover:bg-surface-control hover:text-text-accent`,
  secondary: `${buttonBase} liquid-control bg-surface-card text-text-primary hover:bg-surface-control hover:text-text-accent`,
};

/* Hover for a whole card. */
export const cardHover = "liquid-lift transition-quick";

/* Links to other sites open in a new tab. Links inside the page do not. */
export function linkTarget(href: string) {
  return /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function NewTabNote({ href }: { href: string }) {
  return /^https?:/.test(href) ? <span className="sr-only"> (opens in a new tab)</span> : null;
}

type ButtonLinkProps = ComponentProps<"a"> & { href: string; variant?: keyof typeof buttonStyles };

export function ButtonLink({ variant = "primary", className = "", href, children, ...props }: ButtonLinkProps) {
  return (
    <a href={href} {...linkTarget(href)} className={`${buttonStyles[variant]} ${className}`} {...props}>
      {children}
      <NewTabNote href={href} />
    </a>
  );
}

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-space-xs ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-small bg-surface-panel px-space-sm py-space-xs text-small text-text-tag liquid-control liquid-lens transition-quick hover:bg-surface-tag"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

type SectionProps = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, number, title, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="rounded-xlarge bg-surface-panel p-layout-panel-padding liquid-panel">
      <div className="mb-space-lg flex items-center gap-space-md">
        <span
          aria-hidden="true"
          className="grid size-size-number-box shrink-0 place-items-center rounded-small bg-surface-card text-small text-text-accent liquid-control"
        >
          {number}
        </span>
        <h2 id={headingId} className="text-heading">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
