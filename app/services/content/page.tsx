import ContentClient from "@/components/services/ContentClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Copywriting, Editorial Writing & Brand Narrative | Injaazh",
  description:
    "Human, interview-backed conversion copywriting, technical editorial guides, and sharp brand positioning frameworks built for B2B, SaaS, and growth brands across the US, UK, Canada, and Australia.",
  alternates: {
    canonical: "https://injaazh.com/services/content",
  },
  openGraph: {
    title: "Conversion Copywriting, Editorial Writing & Brand Narrative | Injaazh",
    description:
      "Senior human writers crafting wireframe-ready website copy, SME editorial guides, and cohesive brand positioning.",
    url: "https://injaazh.com/services/content",
    siteName: "Injaazh",
    images: [
      {
        url: "https://injaazh.com/assets/services/content.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Content, Editorial and Copywriting Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversion Copywriting, Editorial Writing & Brand Narrative | Injaazh",
    description:
      "Senior human writers crafting wireframe-ready website copy, SME editorial guides, and cohesive brand positioning.",
    images: ["https://injaazh.com/assets/services/content.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/content#service",
      name: "Content, Conversion Copywriting & Brand Narrative",
      serviceType: "Conversion Copywriting, Editorial Writing, Brand Positioning",
      provider: {
        "@type": "Organization",
        name: "Injaazh",
        url: "https://injaazh.com",
      },
      description:
        "Human, interview-backed website copywriting, technical editorial articles, customer case studies, and category positioning frameworks.",
      url: "https://injaazh.com/services/content",
      areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Content & Editorial Tracks",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Conversion Copywriting",
              url: "https://injaazh.com/services/content/copywriting",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Editorial Writing & Thought Leadership",
              url: "https://injaazh.com/services/content/editorial-writing",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Brand Narrative & Messaging Systems",
              url: "https://injaazh.com/services/content/brand-narrative",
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
          name: "Content",
          item: "https://injaazh.com/services/content",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you use AI to write our website copy or articles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Every deliverable is researched, structured, and written by senior human writers using real interviews, product context, and verified facts.",
          },
        },
        {
          "@type": "Question",
          name: "How do you write accurately about technical or specialized industries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We start with a focused 20-to-30-minute interview with your founder, engineer, or product lead plus review of your docs and sales calls.",
          },
        },
        {
          "@type": "Question",
          name: "Can you write copy directly inside our Figma designs or Next.js site?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We write directly inside Figma layouts so headlines, cards, and CTAs fit cleanly across desktop and mobile without awkward overflow.",
          },
        },
        {
          "@type": "Question",
          name: "How many revision rounds are included?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every project includes two focused revision rounds with a 48-hour turnaround.",
          },
        },
        {
          "@type": "Question",
          name: "Should we start with Brand Narrative, Copywriting, or Editorial Writing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Start with Brand Narrative if positioning is unclear, Conversion Copywriting if pages under-convert, or Editorial Writing to build compounding search and industry authority.",
          },
        },
      ],
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function ContentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
      />
      <ContentClient />
    </>
  );
}
