import type { Metadata } from "next";

import { LegalShell } from "@/components/legal-shell";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How information entered on the Avenir Build & Design portfolio demonstration is handled.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy notice" updated="Last updated December 2026">
      <div className="space-y-8 type-body-3 text-charcoal/70">
        <p>
          This site is a portfolio demonstration for a fictional construction
          and interior design studio. This notice explains what happens to
          information entered on the site.
        </p>

        <section aria-labelledby="privacy-information">
          <h2
            id="privacy-information"
            className="type-title-1 text-charcoal"
          >
            Information you provide
          </h2>
          <p className="mt-3">
            The enquiry form asks for your name, email address, phone number,
            project type, project location, estimated budget and a description
            of the project. These details are used only to understand and
            respond to the enquiry.
          </p>
        </section>

        <section aria-labelledby="privacy-processing">
          <h2 id="privacy-processing" className="type-title-1 text-charcoal">
            How the form is processed
          </h2>
          <p className="mt-3">
            When a form endpoint is configured, submissions are delivered
            through Formspree. Formspree processes the information according to
            its own privacy policy. This demonstration does not maintain a
            separate database of enquiries.
          </p>
        </section>

        <section aria-labelledby="privacy-cookies">
          <h2 id="privacy-cookies" className="type-title-1 text-charcoal">
            Cookies and analytics
          </h2>
          <p className="mt-3">
            This demonstration does not set advertising cookies and does not run
            third party analytics. External links to Instagram, LinkedIn,
            Unsplash and Formspree are governed by the privacy policies of those
            services.
          </p>
        </section>

        <section aria-labelledby="privacy-choices">
          <h2 id="privacy-choices" className="type-title-1 text-charcoal">
            Your choices
          </h2>
          <p className="mt-3">
            Please do not submit sensitive personal information through this
            demonstration form. If you have a question about the information
            shown on this site, contact the studio by email.
          </p>
        </section>

        <section aria-labelledby="privacy-contact">
          <h2 id="privacy-contact" className="type-title-1 text-charcoal">
            Contact
          </h2>
          <p className="mt-3">
            Questions about this notice can be sent to{" "}
            <a
              href={contact.emailHref}
              className="text-charcoal underline decoration-charcoal/20 underline-offset-4 transition-colors duration-300 hover:decoration-charcoal"
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </LegalShell>
  );
}
