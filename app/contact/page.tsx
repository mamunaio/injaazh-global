import { findIndustry } from "@/lib/industries.mjs";
import { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import { business, postalAddressSchema } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact INJAAZH | Web Design, Development & SEO Agency",
  description:
    "Contact INJAAZH about a new website, a redesign, SEO or marketing. Email hello@injaazh.com, call +880 1715-974542 or send a brief. We reply within one business day.",
  keywords: [
    "Contact INJAAZH",
    "Hire a web design agency",
    "Website development agency",
    "SEO agency",
  ],
  alternates: {
    canonical: "https://injaazh.com/contact",
  },
  openGraph: {
    title: "Contact INJAAZH | Web Design, Development & SEO Agency",
    description:
      "Tell us about your website, SEO or marketing project. We reply within one business day.",
    url: "https://injaazh.com/contact",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/themes_jet_final.webp",
        width: 1200,
        height: 630,
        alt: "INJAAZH website design and development work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact INJAAZH | Web Design, Development & SEO Agency",
    description:
      "Tell us about your website, SEO or marketing project. We reply within one business day.",
    images: ["https://injaazh.com/assets/themes_jet_final.webp"],
  },
};

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ type?: string | string[]; industry?: string | string[] }>;
}) {
  const { type, industry } = await searchParams;
  const originIndustry = type === "review" ? findIndustry(industry)?.slug : undefined;
  const initialType = type === "review" ? "audit" : "project";
  return (
    <>
      {/* JSON-LD Schema: ContactPage & Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ContactPage",
                "@id": "https://injaazh.com/contact/#webpage",
                "url": "https://injaazh.com/contact",
                "name": "Contact INJAAZH | Web Design, Development & SEO Agency",
                "description":
                  "Contact INJAAZH about website design, development, SEO and marketing projects.",
                "isPartOf": {
                  "@id": "https://injaazh.com/#website",
                },
                "breadcrumb": {
                  "@type": "BreadcrumbList",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": "https://injaazh.com",
                    },
                    {
                      "@type": "ListItem",
                      "position": 2,
                      "name": "Contact",
                      "item": "https://injaazh.com/contact",
                    },
                  ],
                },
              },
              {
                "@type": "Organization",
                "@id": "https://injaazh.com/#organization",
                "name": "INJAAZH",
                "url": "https://injaazh.com",
                "logo": "https://injaazh.com/assets/logo.webp",
                "contactPoint": [
                  {
                    "@type": "ContactPoint",

                    "contactType": "customer service",
                    "email": business.email,
                    "telephone": business.phone,
                    "areaServed": ["US", "GB", "CA", "AU", "AE", "SA"],
                    "availableLanguage": ["English"],
                  },
                ],
                "address": postalAddressSchema,
              },
            ],
          }),
        }}
      />
      <ContactClient key={`${initialType}-${originIndustry ?? ""}`} industry={originIndustry} initialType={initialType} />
    </>
  );
}
