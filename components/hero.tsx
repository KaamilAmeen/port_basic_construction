import Image from "next/image";
import { MapPin } from "@phosphor-icons/react/dist/ssr";

import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { hero, site } from "@/lib/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pb-20 pt-24 md:pb-24"
    >
      <div className="shell">
        <div className="grid items-center gap-12 pt-4 md:pt-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal delay={0.05}>
              <h1
                id="hero-heading"
                className="hero-heading-gradient mt-6 max-w-2xl type-heading-1"
              >
                {hero.headlineLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl type-body-3 text-charcoal/70">
                {hero.description}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col items-start gap-6">
                <ButtonLink href="#contact" arrow="right">
                  {hero.cta}
                </ButtonLink>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 type-caption-1 text-charcoal/55">
                  <span className="inline-flex items-center gap-2">
                    <MapPin
                      aria-hidden="true"
                      size={18}
                      weight="regular"
                      className="text-charcoal/45"
                    />
                    {site.location}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden size-1 rounded-full bg-charcoal/25 sm:block"
                  />
                  <span>Consultations by appointment</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand md:aspect-[4/3] lg:aspect-[4/5]">
                <Image
                  src={hero.image}
                  alt={hero.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-ivory/90 px-3 py-1 type-caption-3 text-charcoal/70 backdrop-blur-sm">
                  Portfolio demonstration
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-ivory/90 p-4 backdrop-blur-sm md:bottom-6 md:left-6 md:right-auto md:max-w-xs">
                <p className="type-caption-4 text-charcoal/50">
                  {hero.imageLabel}
                </p>
                <p className="mt-1 type-title-3">{hero.imageTitle}</p>
                <p className="mt-1 type-caption-2 text-charcoal/60">
                  {hero.imageLocation}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
