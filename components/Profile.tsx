import Image from "next/image";
import { imagery, person, profile } from "@/data/profile";
import { portraitStandInImage } from "@/data/images";
import { Placeholder } from "@/components/Placeholder";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

export function Profile() {
  const facts = [
    { term: "Education", value: person.education },
    { term: "Location", value: person.location },
    { term: "Main disciplines", value: person.disciplines.join(" · ") },
    { term: "Availability", value: person.availableFrom },
  ];

  return (
    <Section id="profile" label="Profile">
      <Reveal>
        <SectionHeading
          id="profile"
          lead={profile.headingLead}
          accent={profile.headingAccent}
        />
      </Reveal>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-x-14 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <Reveal delay={80}>
          <div className="measure-wide space-y-6 text-[1.0625rem] text-ink-70">
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <PortraitSlot />
        </Reveal>
      </div>

      <Reveal delay={120}>
        <dl className="mt-14 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.term} className="border-t border-rule pt-4">
              <dt className="label">{fact.term}</dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                <Placeholder value={fact.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

/**
 * No stand-in face — a generated or stock portrait would be a small lie in the
 * one place a visitor is most likely to trust the page. Until Casper supplies
 * a real photograph, the column holds a neutral editorial image and the
 * caption says so.
 *
 * TO ADD THE PORTRAIT: put the file in /public/images, then in data/profile.ts
 * set imagery.portrait.src to its path (e.g. "/images/casper-smits.jpg").
 */
function PortraitSlot() {
  const { src, alt } = imagery.portrait;

  return (
    <figure className="w-full max-w-[15rem]">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <Image
            src={portraitStandInImage}
            alt={imagery.profile.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 15rem, 100vw"
            className="object-cover"
          />
        )}
      </div>
      {src ? null : (
        <figcaption className="mt-3 text-[0.8125rem] text-ink-55">
          {imagery.profile.caption}
        </figcaption>
      )}
    </figure>
  );
}
