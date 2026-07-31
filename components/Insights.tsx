import { insights } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

/**
 * Hidden until there is something real to publish. Set insights.enabled to
 * true in data/profile.ts and add entries — an empty notes section says less
 * about a person than no notes section at all, and invented articles say
 * something worse.
 */
export function Insights() {
  if (!insights.enabled || insights.entries.length === 0) return null;

  return (
    <Section id="thinking" label="Notes">
      <Reveal>
        <SectionHeading
          id="thinking"
          lead={insights.headingLead}
          accent={insights.headingAccent}
        />
        <p className="measure-wide mt-6 text-[1.0625rem] text-ink-70">{insights.intro}</p>
      </Reveal>

      <Reveal delay={80}>
        <ul className="mt-12">
          {insights.entries.map((entry) => (
            <li key={entry.href} className="border-t border-rule py-7">
              <p className="label">{entry.date}</p>
              <h3 className="mt-3 text-[1.25rem]">
                <a href={entry.href} className="link link-grow text-ink">
                  {entry.title}
                </a>
              </h3>
              <p className="measure-wide mt-3 text-[0.9375rem] text-ink-70">
                {entry.summary}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
