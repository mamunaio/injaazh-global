import type { Metadata } from "next";
import CookiePolicyClient from "@/components/CookiePolicyClient";

export const metadata: Metadata = {
  title: "Cookie Policy & Browser Storage Controls | Injaazh Global",
  description:
    "Audited inventory of browser storage on injaazh.com: zero third-party ad or analytics trackers, two clearable localStorage keys (theme & injaazh_project_views), self-hosted fonts, and live 1-click browser storage controls.",
  keywords: [
    "Injaazh Global Cookie Policy",
    "ePrivacy Cookie Disclosure",
    "UK PECR Storage Policy",
    "Zero Tracker Website",
    "Global Privacy Control GPC",
    "Browser localStorage Controls",
  ],
  alternates: {
    canonical: "https://injaazh.com/cookies",
  },
  openGraph: {
    title: "Cookie Policy & Browser Storage Controls | Injaazh Global",
    description:
      "Zero third-party ad pixels or analytics cookies. Inspect and clear our two first-party localStorage keys directly from our live control panel.",
    url: "https://injaazh.com/cookies",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Injaazh Global Cookie Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy & Browser Storage Controls | Injaazh Global",
    description:
      "Zero third-party ad trackers, two clearable localStorage keys, self-hosted fonts, and live 1-click storage controls on injaazh.com.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function CookiePolicyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://injaazh.com/cookies#webpage",
        url: "https://injaazh.com/cookies",
        name: "Cookie Policy & Browser Storage Controls | Injaazh Global",
        description:
          "Exact inventory of browser storage keys and infrastructure cookies used on injaazh.com under EU ePrivacy Directive, UK PECR, and CCPA/CPRA.",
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
        "@id": "https://injaazh.com/cookies#breadcrumb",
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
            name: "Cookie Policy",
            item: "https://injaazh.com/cookies",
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
      <CookiePolicyClient />
    </>
  );
}
