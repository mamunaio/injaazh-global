import EditorialWritingClient from "@/components/services/EditorialWritingClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Editorial Writing & Thought Leadership",
  serviceType: "Editorial Writing, Executive Op-Eds, Technical Guides, Case Studies",
  description:
    "SME-interviewed executive op-eds, technical SEO playbooks, proof-driven customer case studies, and original research reports written by senior human editors.",
  url: "https://injaazh.com/services/content/editorial-writing",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/content/editorial-writing",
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
      name: "Editorial Writing",
      item: "https://injaazh.com/services/content/editorial-writing",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much time do our founders or engineers need to spend per article?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually just 20 minutes on a structured voice call (or async voice notes), plus 10 minutes to review the finished draft.",
      },
    },
    {
      "@type": "Question",
      name: "Can you write for technical B2B, SaaS, fintech, or engineering audiences?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our editors understand software architecture, SaaS metrics, SEO, and B2B buying committees rather than producing surface-level marketing fluff.",
      },
    },
    {
      "@type": "Question",
      name: "Do you handle both thought leadership and SEO-focused articles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We balance search-driven guides with opinionated founder op-eds and customer case studies that earn LinkedIn visibility and enterprise trust.",
      },
    },
    {
      "@type": "Question",
      name: "What if we already have an editorial calendar or keyword briefs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can plug directly into your existing Notion, Asana, or Google Sheets calendar and work from your briefs — or build them from scratch.",
      },
    },
    {
      "@type": "Question",
      name: "How many pieces should we publish per month to see real momentum?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most B2B teams see strong momentum publishing 2 to 4 deep, authoritative pieces per month paired with LinkedIn distribution.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function EditorialWritingPage() {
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
      <EditorialWritingClient />
    </>
  );
}
