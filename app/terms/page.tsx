import type { Metadata } from "next";

import { LegalShell } from "@/components/legal-shell";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms for the Avenir Build & Design portfolio demonstration site.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of use" updated="Last updated December 2026">
      <div className="space-y-8 type-body-3 text-charcoal/70">
        <p>
          This site is a portfolio demonstration for a fictional studio. By
          using the site, you accept the terms described on this page.
        </p>

        <section aria-labelledby="terms-content">
          <h2 id="terms-content" className="type-title-1 text-charcoal">
            Demonstration content
          </h2>
          <p className="mt-3">
            Avenir Build &amp; Design, its services, project names, locations and
            descriptions are fictional. All photography is illustrative and does
            not show completed work by the studio. Nothing on this site should be
            treated as a real offer, quotation or professional commitment.
          </p>
        </section>

        <section aria-labelledby="terms-use">
          <h2 id="terms-use" className="type-title-1 text-charcoal">
            Use of the site
          </h2>
          <p className="mt-3">
            You may view and share the site for reference. Please do not misuse
            the enquiry form, attempt to disrupt the site or present the
            demonstration content as real client work.
          </p>
        </section>

        <section aria-labelledby="terms-ip">
          <h2 id="terms-ip" className="type-title-1 text-charcoal">
            Content and photography
          </h2>
          <p className="mt-3">
            The written content and interface are part of this demonstration.
            Photographs are sourced from Unsplash and remain subject to the
            Unsplash license. Brand names and studio details are used for
            demonstration purposes only.
          </p>
        </section>

        <section aria-labelledby="terms-links">
          <h2 id="terms-links" className="type-title-1 text-charcoal">
            External links
          </h2>
          <p className="mt-3">
            Links to external sites are provided for convenience. This
            demonstration is not responsible for the content or policies of
            those sites.
          </p>
        </section>

        <section aria-labelledby="terms-changes">
          <h2 id="terms-changes" className="type-title-1 text-charcoal">
            Changes
          </h2>
          <p className="mt-3">
            These terms may be updated as the demonstration develops. The date
            at the top of this page shows the latest revision.
          </p>
        </section>

        <section aria-labelledby="terms-contact">
          <h2 id="terms-contact" className="type-title-1 text-charcoal">
            Contact
          </h2>
          <p className="mt-3">
            Questions about these terms can be sent to{" "}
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
