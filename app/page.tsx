import type { Metadata } from "next";

import { AboutBenefits } from "@/components/about-benefits";
import { Approach } from "@/components/approach";
import { Consultation } from "@/components/consultation";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { RiskReversal } from "@/components/risk-reversal";
import { Services } from "@/components/services";
import { TaglineReveal } from "@/components/tagline-reveal";
import { absoluteUrl, site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["GeneralContractor", "InteriorDesigner"],
  name: site.name,
  description: site.description,
  url: siteUrl,
  email: site.email,
  telephone: site.phoneDisplay,
  image: absoluteUrl("/images/og-avenir.jpg"),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: "Chennai, Tamil Nadu",
  disambiguatingDescription:
    "A fictional construction and interior design studio created for a portfolio demonstration.",
  sameAs: [site.instagram, site.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="main-content">
        <Hero />
        <AboutBenefits />
        <TaglineReveal />
        <Services />
        <Projects />
        <Process />
        <Approach />
        <Faq />
        <RiskReversal />
        <Consultation />
      </main>
    </>
  );
}
