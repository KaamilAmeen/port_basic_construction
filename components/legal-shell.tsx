import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

import { Eyebrow } from "@/components/ui/eyebrow";

type LegalShellProps = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

export function LegalShell({ title, updated, children }: LegalShellProps) {
  return (
    <main id="main-content" className="bg-ivory">
      <div className="shell pb-20 pt-24 md:pb-24">
        <a
          href="/"
          className="group inline-flex items-center gap-2 type-caption-1 text-charcoal/60 transition-colors duration-300 hover:text-charcoal"
        >
          <ArrowLeft
            aria-hidden="true"
            size={16}
            weight="regular"
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
          />
          Back to home
        </a>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="mt-6 type-heading-3">{title}</h1>
            <p className="mt-4 type-caption-2 text-charcoal/50">{updated}</p>
          </div>

          <article className="max-w-2xl lg:col-span-8">{children}</article>
        </div>
      </div>
    </main>
  );
}
