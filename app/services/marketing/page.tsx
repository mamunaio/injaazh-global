import MarketingClient from "@/components/services/MarketingClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance Marketing, PPC, CRO & Growth Automation | Injaazh",
  description:
    "Full-funnel performance marketing across Google Ads, Meta Ads, conversion rate optimization, server-side tracking, and CRM growth automation built to turn ad spend into profitable pipeline.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing",
  },
  openGraph: {
    title: "Performance Marketing, PPC, CRO & Growth Automation | Injaazh",
    description:
      "Google & Meta Ads, sub-second landing-page CRO, server-side tracking, and CRM automation under one roof.",
    url: "https://injaazh.com/services/marketing",
    siteName: "Injaazh",
    images: [
      {
        url: "https://injaazh.com/assets/services/marketing.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Performance Marketing and Growth Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Performance Marketing, PPC, CRO & Growth Automation | Injaazh",
    description:
      "Google & Meta Ads, sub-second landing-page CRO, server-side tracking, and CRM automation under one roof.",
    images: ["https://injaazh.com/assets/services/marketing.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/marketing#service",
      name: "Performance Marketing & Full-Funnel Growth",
      serviceType: "PPC Campaigns, Conversion Rate Optimization, Growth Automation",
      provider: {
        "@type": "Organization",
        name: "Injaazh",
        url: "https://injaazh.com",
      },
      description:
        "Google & Meta Ads management, landing-page conversion optimization, server-side tracking (sGTM & CAPI), and automated CRM lifecycle workflows.",
      url: "https://injaazh.com/services/marketing",
      areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Performance Marketing Tracks",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "PPC Campaigns & Paid Acquisition",
              url: "https://injaazh.com/services/marketing/ppc-campaigns",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Conversion Rate Optimization (CRO)",
              url: "https://injaazh.com/services/marketing/conversion-optimization",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Growth Automation & CRM Retention",
              url: "https://injaazh.com/services/marketing/growth-automation",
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
          name: "Marketing",
          item: "https://injaazh.com/services/marketing",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What monthly ad budget do we need before working with Injaazh?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We work best with teams spending at least $3,000 to $5,000+ per month on paid media so there is enough conversion volume for reliable A/B testing and algorithm learning.",
          },
        },
        {
          "@type": "Question",
          name: "Do we keep full ownership of our Google Ads, Meta Ads, and CRM accounts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Always. Every campaign, audience, pixel, landing page, and automation workflow lives inside your own accounts.",
          },
        },
        {
          "@type": "Question",
          name: "How do you prevent 'cheap leads' that never close?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We pass actual CRM stages back to Google Ads and Meta via offline conversions and server-side CAPI so bidding algorithms optimize for buyers instead of low-intent clicks.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also design the ad creatives and landing pages?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our performance marketers work alongside our in-house designers, motion artists, and Next.js developers to produce ad variants and fast landing pages directly.",
          },
        },
        {
          "@type": "Question",
          name: "Should we start with PPC, CRO, or Growth Automation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If steady traffic under-converts, start with CRO. If your offer converts well and you need immediate pipeline, start with PPC and clean tracking. If leads go cold after inquiry, start with Growth Automation.",
          },
        },
      ],
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function MarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
      />
      <MarketingClient />
    </>
  );
}
