"use client";

import { useState } from "react";
import { interests, interestsIntro } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { Section, SectionHeading } from "@/components/Section";

/**
 * An index of connections rather than a grid of cards.
 *
 * Each field lists the fields it runs into, which is the argument the whole
 * site is making. Hovering or focusing a row underlines the fields it
 * connects to — an enhancement only: the same relationships are written out
 * in text on every row, so nothing depends on pointer, hover or colour.
 */
export function Interests() {
  const [active, setActive] = useState<string | null>(null);
  const activeConnections =
    interests.find((interest) => interest.id === active)?.connects ?? [];

  const nameOf = (id: string) =>
    interests.find((interest) => interest.id === id)?.name ?? id;

  return (
    <Section id="interests" label="Interests">
      <Reveal>
        <SectionHeading
          id="interests"
          lead="The questions I want to"
          accent="work on."
        />
        <p className="measure-wide mt-6 text-[1.0625rem] text-ink-70">{interestsIntro}</p>
      </Reveal>

      <Reveal delay={80}>
        <ul className="mt-12">
          {interests.map((interest) => {
            const linked = activeConnections.includes(interest.id);

            return (
              <li
                key={interest.id}
                id={`interest-${interest.id}`}
                onMouseEnter={() => setActive(interest.id)}
                onMouseLeave={() => setActive(null)}
                className="grid scroll-mt-28 gap-x-10 gap-y-3 border-t border-rule py-7 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:py-8"
              >
                <h3
                  className={`text-[1.375rem] transition-colors duration-300 md:text-[1.5rem] ${
                    linked
                      ? "text-forest underline decoration-1 underline-offset-[7px]"
                      : "text-ink"
                  }`}
                >
                  {interest.name}
                </h3>

                <div>
                  <p className="measure-wide text-[0.9375rem] leading-relaxed text-ink-70 md:text-base">
                    {interest.description}
                  </p>

                  <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[0.8125rem] text-ink-55">
                    <span className="label">Runs into</span>
                    {interest.connects.map((id, index) => (
                      <span key={id}>
                        <a
                          href={`#interest-${id}`}
                          onFocus={() => setActive(interest.id)}
                          onBlur={() => setActive(null)}
                          className="link link-grow"
                        >
                          {nameOf(id)}
                        </a>
                        {index < interest.connects.length - 1 ? (
                          <span aria-hidden="true">,</span>
                        ) : null}
                      </span>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
