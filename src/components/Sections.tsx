import { certificates, contacts, education, experience, skills, type Credential } from "@/content/site";
import { cardHover, linkTarget, NewTabNote, Section, TagList } from "./ui";

export function Experience() {
  return (
    <Section id="experience" number="02" title="Experience">
      <ol>
        {experience.map((job, index) => {
          const last = index === experience.length - 1;
          return (
            <li key={job.title} className="flex gap-space-md lg:gap-space-lg">
              <p className="hidden w-size-date-column shrink-0 pt-space-2xs text-small text-text-tertiary lg:block">
                {job.dates}
              </p>
              <div aria-hidden="true" className="flex shrink-0 flex-col items-center">
                <span className="mt-space-2xs size-size-timeline-dot rounded-full bg-text-accent lg:mt-space-xs" />
                {!last && <span className="w-size-timeline-line flex-1 bg-border-timeline" />}
              </div>
              <div className={`flex flex-col gap-space-2xs ${last ? "" : "pb-space-xl"}`}>
                <p className="text-small text-text-tertiary lg:hidden">{job.dates}</p>
                <h3 className="text-title">{job.title}</h3>
                <p className="text-small text-text-accent">{job.employer}</p>
                <ul className="mt-space-xs flex list-disc flex-col gap-space-2xs pl-space-lg text-body text-text-secondary">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" number="03" title="Skills">
      <ul className="flex flex-col gap-space-lg">
        {skills.map((skill) => (
          <li key={skill.group} className="flex flex-col gap-space-xs lg:flex-row lg:items-center">
            <h3 className="text-label lg:w-size-skill-column lg:shrink-0">{skill.group}</h3>
            <TagList items={skill.items} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function CredentialList({ items }: { items: Credential[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-col gap-space-2xs py-space-md not-first:border-divider lg:flex-row lg:items-center lg:justify-between lg:gap-space-lg"
        >
          <div className="flex flex-col">
            <h4 className="text-label" lang={item.lang}>
              {item.title}
            </h4>
            <p className="text-small text-text-tertiary">{item.issuer}</p>
          </div>
          <p className="text-small text-text-tertiary lg:shrink-0">{item.date}</p>
        </li>
      ))}
    </ul>
  );
}

export function Education() {
  return (
    <Section id="education" number="04" title="Education">
      <h3 className="sr-only">Degrees and courses</h3>
      <CredentialList items={education} />
      <h3 className="mt-space-lg text-title">Certificates</h3>
      <CredentialList items={certificates} />
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" number="05" title="Contact">
      <ul className="grid gap-space-md lg:grid-cols-3">
        {contacts.map((contact) => (
          <li key={contact.label}>
            <a
              href={contact.href}
              {...linkTarget(contact.href)}
              className={`liquid-card rounded-large bg-surface-card flex min-h-size-control flex-col p-space-lg focus-ring ${cardHover}`}
            >
              <span className="text-small text-text-tertiary">{contact.label}</span>
              <span className="text-label break-all">{contact.value}</span>
              <NewTabNote href={contact.href} />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
