import BrandNarrativeClient from "@/components/services/BrandNarrativeClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Brand Narrative, Positioning & Voice Systems",
  serviceType: "Brand Positioning, Messaging Matrix, Tone of Voice Guidelines",
  description:
    "Category positioning frameworks, persona messaging matrices, practical tone-of-voice playbooks, and founder pitch narratives built in a focused 3-week sprint.",
  url: "https://injaazh.com/services/content/brand-narrative",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/content/brand-narrative",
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
      name: "Brand Narrative",
      item: "https://injaazh.com/services/content/brand-narrative",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is Brand Narrative different from Website Copywriting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Brand Narrative defines your strategic foundation — category positioning, buyer personas, proof pillars, and voice rules. Website Copywriting applies that foundation directly to specific pages.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need a visual rebrand at the same time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not necessarily. Clearer positioning and website messaging often lift conversions immediately on your existing design, or can run in parallel with a visual refresh.",
      },
    },
    {
      "@type": "Question",
      name: "Will our team actually use the voice guide after the sprint?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — it is packed with 20+ real before-and-after rewrites and banned-word lists from your own channels so any writer or rep can apply it in 15 minutes.",
      },
    },
    {
      "@type": "Question",
      name: "Who from our team needs to be involved during the 3-week sprint?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually one or two founders plus your sales or product lead for a 60-minute Week 1 kickoff and two 30-minute review checkpoints.",
      },
    },
    {
      "@type": "Question",
      name: "Can you rewrite our homepage or pitch deck right after locking the narrative?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Most clients pair this sprint with Conversion Copywriting so the new positioning goes live across their site and pitch deck immediately.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function BrandNarrativePage() {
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
      <BrandNarrativeClient />
    </>
  );
}
