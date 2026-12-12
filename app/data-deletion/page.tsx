import type { Metadata } from "next";
import DataDeletionClient from "@/components/DataDeletionClient";

export const metadata: Metadata = {
  title: "Data Deletion Instructions | Injaazh Global & Injaazh ERP",
  description:
    "How to revoke Facebook Login / WhatsApp permissions and request permanent deletion of your personal data from Injaazh ERP, Injaazh Global, and injaazh.com — verified within 5 business days and erased within 30 calendar days.",
  keywords: [
    "Injaazh Data Deletion",
    "Injaazh ERP Data Deletion Instructions",
    "Meta Platform Data Deletion URL",
    "WhatsApp Business Data Removal",
    "GDPR Right to Erasure",
    "CCPA Delete My Personal Information",
  ],
  alternates: {
    canonical: "https://injaazh.com/data-deletion",
  },
  openGraph: {
    title: "Data Deletion Instructions | Injaazh Global & Injaazh ERP",
    description:
      "Step-by-step Meta / Facebook Login revocation, live deletion ticket form, and direct privacy desk erasure within 30 calendar days.",
    url: "https://injaazh.com/data-deletion",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Injaazh Global Data Deletion Instructions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Deletion Instructions | Injaazh Global & Injaazh ERP",
    description:
      "Revoke Meta / Facebook Login access or submit a verified data deletion request for Injaazh ERP, WhatsApp Business, and injaazh.com.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function DataDeletionPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://injaazh.com/data-deletion#webpage",
        url: "https://injaazh.com/data-deletion",
        name: "Data Deletion Instructions | Injaazh Global & Injaazh ERP",
        description:
          "Official data deletion instructions and interactive erasure portal for Injaazh Global, Injaazh ERP, WhatsApp Business, and injaazh.com under Meta Platform Terms, GDPR Art. 17, and CCPA/CPRA.",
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
        "@type": "HowTo",
        "@id": "https://injaazh.com/data-deletion#howto",
        name: "How to Request Permanent Data Deletion from Injaazh Global & Injaazh ERP",
        description:
          "Revoke connected Meta / Facebook Login permissions and submit a verified erasure request to purge personal data from Injaazh Global active systems within 30 calendar days.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Revoke App Access in Facebook Settings",
            text: "Open Facebook Settings & Privacy → Settings → Apps and Websites, locate Injaazh ERP or Injaazh Global, and select Remove to revoke future OAuth tokens.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Submit a Verified Deletion Request",
            text: "Use the live Data Deletion Request form on https://injaazh.com/data-deletion or email privacy@injaazh.com with your name, registered email, and data scope to receive a tracking ticket ID.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Complete Identity Verification & Receive Confirmation",
            text: "Confirm your identity within 5 business days; Injaazh Global permanently removes matching records from active systems and sends written confirmation within 30 calendar days.",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://injaazh.com/data-deletion#breadcrumb",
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
            name: "Data Deletion Instructions",
            item: "https://injaazh.com/data-deletion",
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
      <DataDeletionClient />
    </>
  );
}
