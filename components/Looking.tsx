import { looking } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

export function Looking() {
  return (
    <Section id="looking" label="Looking for">
      <Reveal>
        <SectionHeading
          id="looking"
          lead={looking.headingLead}
          accent={looking.headingAccent}
        />
        <p className="measure-wide mt-8 text-[1.0625rem] text-ink-70">
          {looking.statement}
        </p>
      </Reveal>

      <Reveal delay={80}>
        {/* A set, not a ranking — so no numbers, no cards, no icons. */}
        <ul className="sep-list mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-2 text-[1.0625rem] md:text-[1.125rem]">
          {looking.areas.map((area) => (
            <li key={area} className="text-ink">
              {area}
            </li>
          ))}
        </ul>

        <p className="measure-wide mt-9 border-t border-rule pt-5 text-[0.9375rem] text-ink-55">
          {looking.note}
        </p>
      </Reveal>
    </Section>
  );
}
