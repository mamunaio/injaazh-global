import KeywordStrategyClient from "@/components/services/KeywordStrategyClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Keyword Strategy & Search Intent Architecture",
  serviceType: "Keyword Research, Search Intent Mapping, Topic Cluster Architecture",
  description:
    "Commercial-intent keyword research, competitor gap analysis, 1-to-1 URL topic mapping, hub-and-spoke internal linking, and writer-ready SEO page briefs built for both Google SERPs and AI search.",
  url: "https://injaazh.com/services/seo/keyword-strategy",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/seo/keyword-strategy",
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
      name: "Keyword Strategy",
      item: "https://injaazh.com/services/seo/keyword-strategy",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why not just target the keywords with the highest monthly search volume?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "High-volume broad keywords are usually informational and bring passive readers instead of buyers. Bottom-of-funnel commercial queries with smaller volume consistently generate far higher pipeline ROI.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need to delete our existing blog posts or start over?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rarely. We audit Google Search Console first to identify existing pages with impressions or backlinks, then upgrade, consolidate, or redirect overlapping posts while keeping what already works.",
      },
    },
    {
      "@type": "Question",
      name: "How do you prevent keyword cannibalization across our website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We check live Google SERP overlap before assigning topics so every parent keyword cluster maps 1-to-1 to a single target URL.",
      },
    },
    {
      "@type": "Question",
      name: "Can your team also write and publish the pages from these briefs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can hand our briefs straight to your in-house writers or pair this track with our Editorial Writing and Copywriting teams for end-to-end execution.",
      },
    },
    {
      "@type": "Question",
      name: "How often should a keyword strategy be refreshed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build a 90-day publishing roadmap upfront, then recommend a focused quarterly review using fresh Search Console query data, seasonality, and product updates.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function KeywordStrategyPage() {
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
      <KeywordStrategyClient />
    </>
  );
}
