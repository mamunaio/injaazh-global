import { Metadata } from "next";
import AgencyClient from "@/components/AgencyClient";

export const metadata: Metadata = {
  title: "About Injaazh | Digital Strategy, Design & Engineering",
  description: "Injaazh brings strategy, design, and engineering together to build websites and digital products. Meet the team and explore our work.",
  keywords: ["Global Digital Agency", "Enterprise Web Development", "SEO Strategy", "UI/UX Design Agency", "B2B SaaS Development", "Headless Commerce", "Digital Strategy"],
  alternates: {
    canonical: "https://injaazh.com/agency",
  },
  openGraph: {
    title: "About Injaazh | Digital Strategy, Design & Engineering",
    description: "Injaazh brings strategy, design, and engineering together to build websites and digital products. Meet the team and explore our work.",
    url: "https://injaazh.com/agency",
    type: "website",
  },
};

export default function AgencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Injaazh Global Digital Agency",
    "image": "https://injaazh.com/og-image.png",
    "description": "A digital agency offering strategy, design, web development, and SEO.",
    "url": "https://injaazh.com/agency",

    "areaServed": ["US", "GB", "AU", "CA", "AE"],
    "sameAs": [
      "https://twitter.com/injaazh",
      "https://linkedin.com/company/injaazh"
    ],
    "offers": {
      "@type": "AggregateOffer",
      "itemOffered": [
        {
          "@type": "Service",
          "name": "Enterprise Web Development"
        },
        {
          "@type": "Service",
          "name": "Global SEO Strategy"
        },
        {
          "@type": "Service",
          "name": "UI/UX Design & Architecture"
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AgencyClient />
    </>
  );
}
