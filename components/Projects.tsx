import { isPlaceholder, projects, type Project } from "@/data/profile";
import { Placeholder } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

/**
 * Nothing invented is published here. Each entry is an empty shell with its
 * questions written out, so the section reads as a brief to Casper rather
 * than as fictional work. Set `projects` to [] in data/profile.ts to remove
 * the section entirely until there is something real to show.
 */
export function Projects() {
  if (projects.length === 0) return null;

  return (
    <Section id="work" label="Selected work">
      <Reveal>
        <SectionHeading id="work" lead="Problems" accent="explored." />
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-12">
          {projects.map((project, index) => (
            <ProjectEntry key={`${project.title}-${index}`} project={project} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const incomplete = isPlaceholder(project.title);

  const rows = [
    { term: "Context", value: project.context },
    { term: "Central question", value: project.question },
    { term: "My role", value: project.role },
    { term: "Approach", value: project.approach },
    { term: "Result or learning", value: project.outcome },
  ];

  return (
    <article className="border-t border-rule py-9 md:py-11">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h3 className="text-[1.375rem] md:text-[1.625rem]">
          <Placeholder value={project.title} />
        </h3>
        {incomplete ? <span className="tag-todo">Awaiting content</span> : null}
      </div>

      <dl className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-2">
        {rows.map((row) => (
          <div key={row.term}>
            <dt className="label">{row.term}</dt>
            <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-70">
              <Placeholder value={row.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {project.fields.map((field, index) => (
            <li key={`${field}-${index}`} className="text-[0.8125rem] text-ink-55">
              <Placeholder value={field} />
            </li>
          ))}
        </ul>

        {project.link ? (
          <a href={project.link} className="link link-grow text-[0.875rem]">
            {project.linkLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}
