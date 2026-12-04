import {
  EnvelopeSimple,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

import { EnquiryForm } from "@/components/enquiry-form";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { contact, site } from "@/lib/site";

const contactRows = [
  {
    label: "Email",
    value: site.email,
    href: contact.emailHref,
    Icon: EnvelopeSimple,
    external: false,
  },
  {
    label: "Phone",
    value: site.phoneDisplay,
    href: contact.phoneHref,
    Icon: Phone,
    external: false,
  },
  {
    label: "WhatsApp",
    value: site.whatsappDisplay,
    href: contact.whatsappHref,
    Icon: WhatsappLogo,
    external: true,
  },
];

export function Consultation() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="theme-dark bg-charcoal-deep py-20 text-ivory md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow tone="dark">Start a project</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="contact-heading"
                className="mt-6 max-w-md type-heading-2"
              >
                Let&apos;s talk about your project.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md type-body-3 text-ivory/60">
                Tell us what you have in mind. The first conversation is about
                understanding the space, the scope and the outcome you are
                looking for.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-4">
                {contactRows.map(({ label, value, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="group flex items-center gap-4"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-beige">
                      <Icon aria-hidden="true" size={18} weight="regular" />
                    </span>
                    <span className="flex flex-col">
                      <span className="type-caption-4 text-ivory/45">
                        {label}
                      </span>
                      <span className="type-title-3 text-ivory transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        {value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-beige"
                />
                <div>
                  <p className="type-caption-1 text-ivory/75">
                    {site.location}
                  </p>
                  <p className="mt-1 type-caption-2 text-ivory/45">
                    Consultations by appointment.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="form-surface lg:col-span-7">
            <div className="rounded-2xl bg-ivory p-6 text-charcoal md:p-10">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
