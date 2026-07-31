import Image from "next/image";
import { imagery, perspective } from "@/data/profile";
import { perspectiveImage } from "@/data/images";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

export function Perspective() {
  return (
    <>
      {/* Full-width band. The one moment the grid opens up. */}
      <figure className="mt-4">
        <div className="unveil relative h-[clamp(13rem,34vw,26rem)] w-full overflow-hidden">
          <Image
            src={perspectiveImage}
            alt={imagery.perspective.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="wrap mt-3 text-[0.8125rem] text-ink-55">
          {imagery.perspective.caption}
        </figcaption>
      </figure>

      <Section id="perspective" label="Perspective" divider={false}>
        <Reveal>
          <SectionHeading
            id="perspective"
            lead={perspective.headingLead}
            accent={perspective.headingAccent}
          />
        </Reveal>

        <Reveal delay={80}>
          <p className="statement measure-wide mt-9 text-ink">
            {perspective.statement}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <ul className="mt-14 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {perspective.principles.map((principle) => (
              <li key={principle.title} className="border-t border-rule pt-5">
                <h3 className="text-[1.0625rem] leading-snug">{principle.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-70">
                  {principle.body}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}
