import { contact, isPlaceholder, timeline } from "@/data/profile";
import { Placeholder } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

export function Experience() {
  const cvReady = !isPlaceholder(contact.cvUrl);

  return (
    <Section id="experience" label="Experience">
      <Reveal>
        <SectionHeading
          id="experience"
          lead="Experience that shaped my"
          accent="perspective."
        />
      </Reveal>

      <Reveal delay={80}>
        <ol className="mt-12">
          {timeline.map((entry, index) => (
            <li
              key={`${entry.role}-${index}`}
              className="relative border-l border-rule pb-12 pl-8 last:pb-0 md:pl-10"
            >
              <span
                aria-hidden="true"
                className="absolute top-[0.6rem] left-0 h-px w-4 bg-forest md:w-5"
              />

              <p className="label">
                {entry.kind === "education" ? "Education" : "Experience"}
              </p>

              <h3 className="mt-3 text-[1.375rem] md:text-[1.5rem]">
                <Placeholder value={entry.role} />
              </h3>

              <p className="mt-2 text-[0.9375rem] text-ink-70">
                <Placeholder value={entry.organisation} />
                <span aria-hidden="true" className="mx-2 text-ink-55">
                  ·
                </span>
                <Placeholder value={entry.dates} />
              </p>

              <p className="measure-wide mt-5 text-[0.9375rem] leading-relaxed text-ink-70 md:text-base">
                <Placeholder value={entry.description} />
              </p>

              {entry.themes.length > 0 ? (
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {entry.themes.map((theme, themeIndex) => (
                    <li
                      key={`${theme}-${themeIndex}`}
                      className="text-[0.8125rem] text-ink-55"
                    >
                      <Placeholder value={theme} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-rule pt-8">
          {cvReady ? (
            <a
              href={contact.cvUrl}
              className="btn btn-secondary"
              download
            >
              Download CV
            </a>
          ) : (
            <>
              <span className="btn btn-secondary" aria-disabled="true">
                Download CV
              </span>
              <span className="text-[0.8125rem] text-ink-55">
                <Placeholder value="[Add CV file to enable this download]" />
              </span>
            </>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
