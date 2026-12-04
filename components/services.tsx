import Image from "next/image";
import {
  Armchair,
  ArrowUpRight,
  Buildings,
  House,
  PaintBrush,
} from "@phosphor-icons/react/dist/ssr";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/site";

const serviceIcons = {
  house: House,
  buildings: Buildings,
  armchair: Armchair,
  paint: PaintBrush,
} as const;

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-ivory py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow>Services</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="services-heading"
                className="mt-6 max-w-xl type-heading-3"
              >
                Services shaped around the project.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-5">
            <div className="flex flex-col items-start gap-6 md:items-end">
              <p className="max-w-sm type-body-3 text-charcoal/65 md:text-right">
                Construction and interior design can be approached together or
                as separate scopes, depending on what the space needs.
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 type-title-4 text-charcoal underline decoration-charcoal/20 underline-offset-4 transition-colors duration-300 hover:decoration-charcoal"
              >
                <span>Discuss your project</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  weight="regular"
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <Reveal key={service.title} delay={(index % 2) * 0.05}>
                <article className="group h-full">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-ivory/90 px-3 py-1 type-caption-3 text-charcoal/70 backdrop-blur-sm">
                      {service.number}
                    </span>
                  </div>

                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="type-caption-3 uppercase tracking-wider text-charcoal/40">
                        Service {service.number}
                      </p>
                      <h3 className="mt-2 type-title-1">{service.title}</h3>
                      <p className="mt-3 max-w-md type-body-6 text-charcoal/65">
                        {service.description}
                      </p>
                    </div>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-charcoal/15 text-charcoal/55">
                      <Icon aria-hidden="true" size={20} weight="regular" />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
