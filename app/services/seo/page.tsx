import SeoClient from "@/components/services/SeoClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical SEO, Keyword Strategy & Local Rankings | Injaazh",
  description:
    "Engineering-led technical SEO audits, buyer-intent keyword architecture, and local Google Map Pack optimization built to turn organic search into compounding pipeline across the US, UK, Canada, and Australia.",
  alternates: {
    canonical: "https://injaazh.com/services/seo",
  },
  openGraph: {
    title: "Technical SEO, Keyword Strategy & Local Rankings | Injaazh",
    description:
      "Engineering-led technical SEO audits, buyer-intent keyword architecture, and local Map Pack rankings.",
    url: "https://injaazh.com/services/seo",
    siteName: "Injaazh",
    images: [
      {
        url: "https://injaazh.com/assets/services/seo.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Technical SEO & Organic Search Growth",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical SEO, Keyword Strategy & Local Rankings | Injaazh",
    description:
      "Engineering-led technical SEO audits, buyer-intent keyword architecture, and local Map Pack rankings.",
    images: ["https://injaazh.com/assets/services/seo.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/seo#service",
      name: "Technical SEO & Organic Search Growth",
      serviceType: "Technical SEO Audits, Keyword Strategy, Local SEO",
      provider: {
        "@type": "Organization",
        name: "Injaazh",
        url: "https://injaazh.com",
      },
      description:
        "Engineering-led technical SEO audits, buyer-intent keyword architecture, and local Map Pack optimization built to turn organic search into compounding pipeline.",
      url: "https://injaazh.com/services/seo",
      areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SEO Service Tracks",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Technical SEO Audits & Core Web Vitals",
              url: "https://injaazh.com/services/seo/technical-audits",
              description:
                "Full crawl diagnostics, JavaScript & Next.js SSR rendering checks, Core Web Vitals fixes, and validated JSON-LD schema graphs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Keyword & Content Strategy",
              url: "https://injaazh.com/services/seo/keyword-strategy",
              description:
                "Buyer-intent topic maps, competitor gap analysis, internal linking architecture, and writer-ready page briefs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Local SEO & Google Map Pack Rankings",
              url: "https://injaazh.com/services/seo/local-rankings",
              description:
                "Google Business Profile tuning, local citation parity, geo-targeted landing pages, and LocalBusiness schema.",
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
          name: "SEO",
          item: "https://injaazh.com/services/seo",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does it realistically take to see measurable SEO results?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Technical fixes and existing money-page upgrades often produce visible movement in Google Search Console within 4 to 8 weeks. Building compounding non-branded pipeline from new content clusters and authority typically takes 3 to 6 months.",
          },
        },
        {
          "@type": "Question",
          name: "Do you only hand over recommendations, or do you actually implement technical fixes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do both. If you have an internal dev team, we deliver prioritized pull-request-ready tickets. If you want us to ship Next.js metadata, JSON-LD schema, redirects, and Core Web Vitals fixes directly in your repo, we handle that end to end.",
          },
        },
        {
          "@type": "Question",
          name: "How do you optimize for Google AI Overviews and AI search engines?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We build clean crawlable HTML, validated entity JSON-LD schema, crisp semantic headings, and direct first-hand answers so both traditional search engines and AI summaries cite your brand.",
          },
        },
        {
          "@type": "Question",
          name: "Should we start with a Technical Audit, Keyword Strategy, or Local SEO?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If your site has indexation drops, slow mobile speeds, or a recent migration, start with a Technical Audit. If it is technically healthy but missing buyer-intent pages, start with Keyword Strategy. If you rely on regional calls and Google Maps, start with Local Rankings.",
          },
        },
        {
          "@type": "Question",
          name: "How do you measure and report ROI each month?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every client gets a live Looker Studio dashboard tracking non-branded organic traffic, Page 1 commercial rankings, Core Web Vitals health, and actual conversions tied back to specific landing pages.",
          },
        },
      ],
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function SEOPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
      />
      <SeoClient />
    </>
  );
}
