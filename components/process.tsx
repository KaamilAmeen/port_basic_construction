import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="theme-dark bg-charcoal py-20 text-ivory md:py-24"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow tone="dark">Process</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="process-heading"
                className="mt-6 max-w-sm type-heading-3"
              >
                Three steps, clearly{"\u00A0"}handled.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm type-body-3 text-ivory/60">
                From the first conversation to the final finish, each stage is
                discussed before it begins.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              {processSteps.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.05}>
                  <article className="flex h-full flex-col">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-ivory/15 type-caption-3 text-beige">
                      {step.number}
                    </span>
                    <h3 className="mt-6 type-heading-5">{step.title}</h3>
                    <p className="mt-3 type-body-6 text-ivory/60">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-12 border-t border-ivory/10 pt-8">
                <ButtonLink href="#contact" variant="light" arrow="right">
                  Start a conversation
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
