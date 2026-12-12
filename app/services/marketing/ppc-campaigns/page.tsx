import PpcCampaignsClient from "@/components/services/PpcCampaignsClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "PPC Campaign Management & Paid Acquisition",
  serviceType: "Google Ads, Meta Ads, LinkedIn Ads, Server-Side Conversion Tracking",
  description:
    "Profit-led Google Search, Shopping, Meta, and LinkedIn ad campaigns backed by server-side GTM, Meta CAPI, offline CRM conversion sync, and weekly creative testing.",
  url: "https://injaazh.com/services/marketing/ppc-campaigns",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/marketing/ppc-campaigns",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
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
    {
      "@type": "ListItem",
      position: 4,
      name: "PPC Campaigns",
      item: "https://injaazh.com/services/marketing/ppc-campaigns",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How quickly can PPC campaigns start generating qualified leads?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once tracking and landing pages are verified, Google Search and Meta campaigns go live within 10 to 14 days and start capturing leads immediately, with the first 30 days calibrating search terms and creative winners.",
      },
    },
    {
      "@type": "Question",
      name: "Do we pay Google and Meta directly, or through Injaazh?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You always pay ad platforms directly inside your own ad accounts. Our management fee is separate and transparent with zero hidden media markups.",
      },
    },
    {
      "@type": "Question",
      name: "Why do you separate branded search from non-branded campaigns?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Branded search converts cheaply and hides whether cold acquisition is profitable. Separating brand from non-brand keeps ROAS and CPA reporting honest.",
      },
    },
    {
      "@type": "Question",
      name: "What if our current landing pages are slow or convert poorly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our in-house UI/UX designers and Next.js developers can build dedicated sub-second landing pages matched to each ad group so paid traffic converts instead of bouncing.",
      },
    },
    {
      "@type": "Question",
      name: "How do you handle Performance Max (PMax) and AI bidding without losing control?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We use strict brand exclusions, margin-based asset groups, strong creative inputs, and offline CRM conversion values so automated bidding stays anchored to profit.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function PPCCampaignsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
      <PpcCampaignsClient />
    </>
  );
}
