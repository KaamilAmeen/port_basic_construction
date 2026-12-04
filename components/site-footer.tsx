import {
  ArrowUpRight,
  Clock,
  EnvelopeSimple,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

import { BrandMark } from "@/components/ui/brand-mark";
import { contact, navItems, site } from "@/lib/site";

const socials = [
  { label: "Instagram", href: site.instagram, Icon: InstagramLogo },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinLogo },
];

export function SiteFooter() {
  return (
    <footer className="theme-dark bg-charcoal-deep text-ivory">
      <div className="shell py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BrandMark tone="dark" />
            <p className="mt-8 max-w-sm type-heading-4 text-ivory">
              {site.brandLine}
            </p>
            <p className="mt-4 max-w-sm type-body-6 text-ivory/60">
              {site.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h2 className="type-caption-3 uppercase tracking-wider text-ivory/45">
                Explore
              </h2>
              <ul className="mt-6 space-y-3">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="type-body-5 text-ivory/70 transition-colors duration-300 hover:text-ivory"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="type-body-5 text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="type-caption-3 uppercase tracking-wider text-ivory/45">
                Contact
              </h2>
              <ul className="mt-6 space-y-3">
                <li>
                  <a
                    href={contact.emailHref}
                    className="type-body-5 text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phoneHref}
                    className="type-body-5 text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 type-body-5 text-ivory/70 transition-colors duration-300 hover:text-ivory"
                  >
                    WhatsApp
                    <WhatsappLogo aria-hidden="true" size={16} weight="regular" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-caption-3 uppercase tracking-wider text-ivory/45">
              Studio
            </h2>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-beige"
                />
                <span className="type-body-6 text-ivory/65">{site.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-beige"
                />
                <span className="type-body-6 text-ivory/65">{site.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  aria-hidden="true"
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-beige"
                />
                <a
                  href={contact.phoneHref}
                  className="type-body-6 text-ivory/65 transition-colors duration-300 hover:text-ivory"
                >
                  Call the studio
                </a>
              </li>
              <li className="flex items-start gap-3">
                <EnvelopeSimple
                  aria-hidden="true"
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-beige"
                />
                <a
                  href={contact.emailHref}
                  className="type-body-6 text-ivory/65 transition-colors duration-300 hover:text-ivory"
                >
                  Send an email
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ivory/20 px-3 py-2 type-caption-4 text-ivory/70 transition-colors duration-300 hover:border-ivory/40 hover:text-ivory"
                >
                  <Icon aria-hidden="true" size={16} weight="regular" />
                  {label}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={12}
                    weight="regular"
                    className="text-ivory/40"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-ivory/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="type-caption-2 text-ivory/55">
              © 2026 {site.name}. All rights reserved.
            </p>
            <p className="max-w-xl type-caption-5 text-ivory/40">
              Avenir Build &amp; Design is a fictional studio created for this
              portfolio demonstration. Project names and details are invented,
              and all photography is illustrative.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/privacy"
              className="type-caption-4 text-ivory/55 transition-colors duration-300 hover:text-ivory"
            >
              Privacy notice
            </a>
            <a
              href="/terms"
              className="type-caption-4 text-ivory/55 transition-colors duration-300 hover:text-ivory"
            >
              Terms of use
            </a>
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noreferrer noopener"
              className="type-caption-4 text-ivory/55 transition-colors duration-300 hover:text-ivory"
            >
              Photography via Unsplash
            </a>
            <a
              href="#main-content"
              className="type-caption-4 text-ivory/55 transition-colors duration-300 hover:text-ivory"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
