import type { Metadata } from "next";
import PrivacyPolicyClient from "@/components/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Injaazh Global",
  description:
    "How Injaazh Global collects, uses, retains, and protects personal data across injaazh.com — structured for GDPR, UK GDPR, CCPA/CPRA, and Meta Platform compliance.",
  keywords: [
    "Injaazh Global Privacy Policy",
    "INJAAZH Data Protection",
    "GDPR Privacy Notice",
    "CCPA CPRA No Sale Policy",
    "Meta WhatsApp Data Deletion",
  ],
  alternates: {
    canonical: "https://injaazh.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Injaazh Global",
    description:
      "Plain-English transparency on data collection, vetted sub-processors, retention periods, and your global privacy rights under GDPR, UK GDPR, and CCPA/CPRA.",
    url: "https://injaazh.com/privacy-policy",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Injaazh Global Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Injaazh Global",
    description:
      "How Injaazh Global collects, protects, and lets you control your personal data — GDPR, UK GDPR, CCPA/CPRA, and Meta compliant.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function PrivacyPolicyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://injaazh.com/privacy-policy#webpage",
        url: "https://injaazh.com/privacy-policy",
        name: "Privacy Policy | Injaazh Global",
        description:
          "How Injaazh Global collects, uses, retains, and protects personal data across injaazh.com under GDPR, UK GDPR, CCPA/CPRA, and Meta Platform guidelines.",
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
          email: "privacy@injaazh.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://injaazh.com/privacy-policy#breadcrumb",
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
            name: "Privacy Policy",
            item: "https://injaazh.com/privacy-policy",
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
      <PrivacyPolicyClient />
    </>
  );
}
