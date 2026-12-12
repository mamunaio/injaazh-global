import UiUxDesignClient from "@/components/services/UiUxDesignClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product UI/UX Design, Brand Identity & Figma Design Systems | INJAAZH",
  description:
    "Product UI/UX design, tokenized Figma component libraries, interactive prototypes, and motion systems built for clarity, WCAG AA accessibility, and clean engineering handoff.",
  alternates: {
    canonical: "https://injaazh.com/services/ui-ux-design",
  },
  openGraph: {
    title: "Product UI/UX Design, Brand Identity & Figma Design Systems | INJAAZH",
    description:
      "Product UI/UX design, tokenized Figma component libraries, interactive prototypes, and motion systems built for clarity, WCAG AA accessibility, and clean engineering handoff.",
    url: "https://injaazh.com/services/ui-ux-design",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/ui-ux-design.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Product UI/UX Design & Figma Design Systems",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product UI/UX Design, Brand Identity & Figma Design Systems | INJAAZH",
    description:
      "Product UI/UX design, tokenized Figma component libraries, interactive prototypes, and motion systems built for clarity and clean engineering handoff.",
    images: ["https://injaazh.com/assets/services/ui-ux-design.jpg"],
  },
};

export default function UiUxDesignPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://injaazh.com/services/ui-ux-design#service",
        name: "Product UI/UX Design & Figma Design Systems",
        serviceType: "UI/UX Design, Brand Identity, Design Systems & Motion Design",
        provider: {
          "@type": "Organization",
          name: "INJAAZH",
          url: "https://injaazh.com",
        },
        description:
          "Product UI/UX design, tokenized Figma component libraries, interactive prototypes, and motion choreography built for clear usability and smooth developer handoff.",
        url: "https://injaazh.com/services/ui-ux-design",
        areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Product Design Tracks",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Brand Identity & Visual Language",
                url: "https://injaazh.com/services/ui-ux-design/brand-identity",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Design Systems & Figma Libraries",
                url: "https://injaazh.com/services/ui-ux-design/design-systems",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Motion Design & Micro-Interactions",
                url: "https://injaazh.com/services/ui-ux-design/motion-graphics",
              },
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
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
            name: "Services",
            item: "https://injaazh.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Product & UI/UX Design",
            item: "https://injaazh.com/services/ui-ux-design",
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
      <UiUxDesignClient />
    </>
  );
}
