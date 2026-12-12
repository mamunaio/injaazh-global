import ConversionOptimizationClient from "@/components/services/ConversionOptimizationClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conversion Rate Optimization (CRO) & A/B Testing",
  serviceType: "Conversion Rate Optimization, Funnel Research, A/B Split Testing",
  description:
    "Evidence-led conversion rate optimization combining GA4 funnel audits, heatmaps, session replays, high-speed landing page UX, and statistically rigorous A/B testing.",
  url: "https://injaazh.com/services/marketing/conversion-optimization",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/marketing/conversion-optimization",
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
      name: "Conversion Optimization",
      item: "https://injaazh.com/services/marketing/conversion-optimization",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much traffic do we need to run statistically valid A/B tests?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For clean A/B split tests we generally look for 300–500+ monthly conversions on the target funnel. For lower-traffic sites, we run high-impact conversion research (replays, user testing, speed & copy upgrades) and measure before-and-after lift honestly.",
      },
    },
    {
      "@type": "Question",
      name: "Will running A/B tests slow down our website or hurt SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. We avoid heavy client-side DOM injectors that cause flicker, use lightweight server/edge splits where supported, preserve canonical URLs, and follow Google experiment guidelines.",
      },
    },
    {
      "@type": "Question",
      name: "What if an experiment loses or comes back inconclusive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We report results honestly without cherry-picking segments. Losing or inconclusive tests protect you from shipping changes that would quietly reduce revenue.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need our own developers to implement CRO variants?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Our in-house Next.js, React, Shopify, and WordPress engineers can build and ship variants directly via pull requests, or hand Figma specs to your internal team.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can we see conversion improvements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Obvious UX bugs, broken mobile forms, and slow above-the-fold loads are fixed within 10 to 14 days. Formal A/B experiments typically run 2 to 4 weeks per cycle.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function ConversionOptimizationPage() {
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
      <ConversionOptimizationClient />
    </>
  );
}
