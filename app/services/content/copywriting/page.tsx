import CopywritingClient from "@/components/services/CopywritingClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Conversion Copywriting & Direct Response",
  serviceType: "Website Copywriting, Landing Page Copy, Email Sequences, UX Micro-Copy",
  description:
    "Voice-of-customer conversion copywriting for homepages, paid landing pages, pricing tables, lifecycle emails, and product UI micro-copy delivered Figma-ready with A/B headline variants.",
  url: "https://injaazh.com/services/content/copywriting",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/content/copywriting",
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
      name: "Content",
      item: "https://injaazh.com/services/content",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Copywriting",
      item: "https://injaazh.com/services/content/copywriting",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can you rewrite just our homepage and pricing page, or do we need a full site rewrite?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can start with your highest-leverage pages — such as a homepage, pricing page, or two paid landing pages — and expand once you see conversion lift.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need a Brand Narrative guide before hiring you for copywriting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not required. If you have positioning docs we plug straight into them; otherwise our Voice-of-Customer research and section outline give us everything needed.",
      },
    },
    {
      "@type": "Question",
      name: "How do you hand off copy so it does not break our website design?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We write directly inside Figma frames or structured wireframes with strict character discipline so headlines and cards stay balanced across desktop and mobile.",
      },
    },
    {
      "@type": "Question",
      name: "Will the copy also be optimized for SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We align H1s, H2s, body semantics, and meta tags with your target commercial keywords without awkward keyword stuffing.",
      },
    },
    {
      "@type": "Question",
      name: "Can your team also design and build the landing pages?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our copywriters work alongside our UI/UX designers and Next.js developers, so we can deliver copy alone or ship the complete live page.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function CopywritingPage() {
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
      <CopywritingClient />
    </>
  );
}
