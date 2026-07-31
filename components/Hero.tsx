import Image from "next/image";
import { hero, imagery, person } from "@/data/profile";
import { heroImage } from "@/data/images";

/**
 * One message, one image, two ways forward. No statistics, no icon row —
 * the headline is the thesis and everything else defers to it.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative">
      <div className="wrap">
        <div className="grid items-center gap-12 pt-12 pb-16 lg:grid-cols-12 lg:gap-x-16 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7 xl:col-span-6">
            <p
              className="rise eyebrow label-mark max-w-[30rem]"
              style={{ animationDelay: "60ms" }}
            >
              {person.availability}
            </p>

            <h1
              id="hero-heading"
              className="rise mt-7 text-[clamp(2.125rem,1.1rem+4.1vw,4.125rem)] leading-[1.03]"
              style={{ animationDelay: "160ms" }}
            >
              {hero.headingLead} <span className="accent">{hero.headingAccent}</span>
            </h1>

            <p
              className="rise measure-wide mt-8 text-[1.0625rem] text-ink-70 md:text-[1.125rem]"
              style={{ animationDelay: "300ms" }}
            >
              {hero.lede}
            </p>

            <div
              className="rise mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "420ms" }}
            >
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-secondary">
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Photograph runs to the right edge of the viewport on large screens. */}
          <div className="bleed-right lg:col-span-5 xl:col-span-6">
            <figure className="unveil" style={{ animationDelay: "220ms" }}>
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
                <Image
                  src={heroImage}
                  alt={imagery.hero.alt}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[0.8125rem] text-ink-55">
                <span>{imagery.hero.caption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
