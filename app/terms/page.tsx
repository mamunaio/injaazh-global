import type { Metadata } from "next";
import TermsOfServiceClient from "@/components/TermsOfServiceClient";

export const metadata: Metadata = {
  title: "Terms of Service & B2B Agency MSA Baseline | Injaazh Global",
  description:
    "Website usage rules, free diagnostic tool disclaimers, and B2B Master Service Terms for Injaazh Global — covering full IP assignment on payment, 30-day warranty, mutual NDAs, indemnification, and England & Wales governing law.",
  keywords: [
    "Injaazh Global Terms of Service",
    "Digital Agency Master Service Agreement",
    "Software Development IP Assignment Terms",
    "B2B Agency Warranty and SLA",
    "England and Wales Governing Law Agency Contract",
  ],
  alternates: {
    canonical: "https://injaazh.com/terms",
  },
  openGraph: {
    title: "Terms of Service & B2B Agency MSA Baseline | Injaazh Global",
    description:
      "Clear commercial terms governing injaazh.com and client engagements: 100% bespoke IP assignment on cleared payment, 30-day post-launch warranty, mutual NDAs, and fair risk allocation.",
    url: "https://injaazh.com/terms",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Injaazh Global Terms of Service",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service & B2B Agency MSA Baseline | Injaazh Global",
    description:
      "Website use, free tool disclaimers, IP ownership, 30-day warranty, mutual confidentiality, and England & Wales governing law.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function TermsOfServicePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://injaazh.com/terms#webpage",
        url: "https://injaazh.com/terms",
        name: "Terms of Service & B2B Agency MSA Baseline | Injaazh Global",
        description:
          "Website Terms of Use and baseline B2B Master Service Terms governing digital engineering, UI/UX design, technical SEO, content, and strategy engagements with Injaazh Global.",
        datePublished: "2026-12-12",
        dateModified: "2026-12-12",
        inLanguage: "en-US",
        isPartOf: {
          "@id": "https://injaazh.com/#website",
        },
        about: {
          "@type": "Organization",
          name: "Injaazh Global",
          url: "https://injaazh.com",
          email: "legal@injaazh.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://injaazh.com/terms#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://injaazh.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Terms of Service",
            item: "https://injaazh.com/terms",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <TermsOfServiceClient />
    </>
  );
}
