import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { values } from "@/lib/site";

export function Approach() {
  return (
    <section
      aria-labelledby="approach-heading"
      className="bg-ivory py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
              <Image
                src="/images/approach-interior.jpg"
                alt="A calm interior with natural timber, soft textiles and warm daylight."
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-ivory/90 p-4 backdrop-blur-sm">
                <p className="type-caption-4 text-charcoal/50">
                  Material direction
                </p>
                <p className="mt-1 type-title-3">
                  Texture, light and proportion
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Our approach</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="approach-heading"
                className="mt-6 max-w-lg type-heading-3"
              >
                What guides our work.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg type-body-3 text-charcoal/65">
                Good spaces are the result of many considered decisions. These
                principles shape how each project is planned, detailed and
                built.
              </p>
            </Reveal>

            <div className="mt-10 space-y-8">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.04}>
                  <div className="flex gap-4 md:gap-6">
                    <span className="pt-1 type-caption-3 text-charcoal/35">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="type-title-2">{value.title}</h3>
                      <p className="mt-2 max-w-md type-body-6 text-charcoal/65">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
