import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { riskSteps } from "@/lib/site";

export function RiskReversal() {
  return (
    <section
      aria-labelledby="risk-heading"
      className="bg-beige-soft py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Getting started</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="risk-heading" className="mt-6 max-w-md type-heading-3">
                A first conversation, with no obligation.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md type-body-3 text-charcoal/65">
                You do not need final drawings or a fixed budget to begin.
                Share what you know about the project and we will work out the
                right next step together.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10">
                <ButtonLink href="#contact" variant="outline" arrow="right">
                  Request a consultation
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-6">
              {riskSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <li className="flex gap-4 rounded-2xl border border-charcoal/10 bg-ivory p-6 md:gap-6 md:p-8">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-beige/60 type-caption-3 text-charcoal/70">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="type-title-1">{step.title}</h3>
                      <p className="mt-2 max-w-md type-body-6 text-charcoal/65">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
