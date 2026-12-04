import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main-content" className="bg-ivory">
      <div className="shell flex min-h-dvh flex-col justify-center pb-20 pt-24 md:pb-24">
        <Eyebrow>Page not found</Eyebrow>
        <p aria-hidden="true" className="mt-6 type-heading-1 text-beige">
          404
        </p>
        <h1 className="mt-4 max-w-xl type-heading-3">
          This page is not here.
        </h1>
        <p className="mt-4 max-w-md type-body-3 text-charcoal/65">
          The link may have changed, or the address may be incorrect. Head back
          to the homepage, or start a conversation about a project.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/" arrow="right">
            Back to home
          </ButtonLink>
          <ButtonLink href="/#contact" variant="outline" arrow="none">
            Request a consultation
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
