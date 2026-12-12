import LocalRankingsClient from "@/components/services/LocalRankingsClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO & Google Map Pack Rankings",
  serviceType: "Local SEO, Google Business Profile Optimization, Citation Cleanup",
  description:
    "Google Business Profile tuning, NAP citation parity across Google, Apple, and Bing Maps, authentic city landing pages, and genuine review workflows built to drive local calls and visits.",
  url: "https://injaazh.com/services/seo/local-rankings",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/seo/local-rankings",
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
      name: "SEO",
      item: "https://injaazh.com/services/seo",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Local Rankings",
      item: "https://injaazh.com/services/seo/local-rankings",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can a service-area business rank on Google Maps without a public storefront?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Service-area businesses can hide their address and define service regions cleanly in Google Business Profile, paired with strong city landing pages that comply with Google guidelines.",
      },
    },
    {
      "@type": "Question",
      name: "How many locations or cities can we target?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each verified physical branch gets its own GBP and dedicated location page. Service-area businesses get focused regional pages built around real local demand without thin doorway spam.",
      },
    },
    {
      "@type": "Question",
      name: "Why are competitors with fewer reviews sometimes ranking above us?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Review count is only one signal. Proximity, primary business category accuracy, website topical relevance, and clean NAP consistency often outweigh raw review volume.",
      },
    },
    {
      "@type": "Question",
      name: "Do you buy reviews or use automated review-gating tools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Never. Buying reviews or gating unhappy customers violates Google policy and risks suspension. We build 1-tap SMS, email, and QR workflows for genuine customer reviews.",
      },
    },
    {
      "@type": "Question",
      name: "How do you track whether local SEO is actually bringing customers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We combine Google Business Profile actions (calls, direction requests, website clicks) with UTM-tagged links in GA4 and neighborhood geo-grid heatmaps.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function LocalRankingsPage() {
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
      <LocalRankingsClient />
    </>
  );
}
