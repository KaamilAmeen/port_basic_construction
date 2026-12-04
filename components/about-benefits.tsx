import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { about, benefits } from "@/lib/site";

export function AboutBenefits() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-ivory-deep py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal delay={0.05}>
              <h2
                id="about-heading"
                className="mt-6 max-w-md type-heading-3"
              >
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 max-w-md space-y-4 type-body-3 text-charcoal/70">
                <p>{about.lead}</p>
                <p>{about.body}</p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-charcoal/10 bg-ivory px-4 py-2">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-charcoal/60"
                />
                <p className="type-caption-1 text-charcoal/65">
                  Residential and commercial projects
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 0.05}>
                  <article className="h-full">
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-beige/60 type-caption-4 text-charcoal/70">
                      0{index + 1}
                    </span>
                    <h3 className="mt-4 type-title-2">{benefit.title}</h3>
                    <p className="mt-3 max-w-xs type-body-6 text-charcoal/65">
                      {benefit.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
