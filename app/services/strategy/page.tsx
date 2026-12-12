import StrategyClient from "@/components/services/StrategyClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Strategy, Business Intelligence & UX Audits | INJAAZH",
  description:
    "Builder-led digital strategy for growing companies across the US, UK, and global markets. Practical digital transformation roadmaps, live BI dashboards, and evidence-backed UX audits.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy",
  },
  openGraph: {
    title: "Digital Strategy, Business Intelligence & UX Audits | INJAAZH",
    description:
      "Builder-led digital strategy: phased transformation roadmaps, unified business intelligence dashboards, and severity-ranked UX audits built for execution.",
    url: "https://injaazh.com/services/strategy",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/strategy.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Digital Strategy, Business Intelligence & UX Audits",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Strategy, Business Intelligence & UX Audits | INJAAZH",
    description:
      "Builder-led digital strategy: phased transformation roadmaps, unified business intelligence dashboards, and severity-ranked UX audits built for execution.",
    images: ["https://injaazh.com/assets/services/strategy.jpg"],
  },
};

export default function StrategyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://injaazh.com/services/strategy#service",
        name: "Digital Strategy, Business Intelligence & UX Audits",
        provider: {
          "@type": "Organization",
          name: "INJAAZH",
          url: "https://injaazh.com",
        },
        description:
          "Builder-led digital strategy covering phased digital transformation roadmaps, unified executive business intelligence dashboards, and evidence-backed UX and accessibility audits.",
        url: "https://injaazh.com/services/strategy",
        areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Strategy Tracks",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Digital Transformation & Modernization",
                url: "https://injaazh.com/services/strategy/digital-transformation",
                description:
                  "Legacy system audits, cloud-native architecture specs, API integration plans, and phased zero-downtime migration roadmaps.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Intelligence & Data Analytics",
                url: "https://injaazh.com/services/strategy/business-intelligence",
                description:
                  "Unified executive KPI dashboards, server-side GA4 pipelines, BigQuery and Postgres modeling, and revenue-tied marketing attribution.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "UX Audits & Accessibility Diagnostics",
                url: "https://injaazh.com/services/strategy/ux-audits",
                description:
                  "End-to-end heuristic reviews, session replay diagnostics, WCAG 2.2 AA accessibility audits, and prioritized Figma fix specs.",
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
            name: "Strategy",
            item: "https://injaazh.com/services/strategy",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can we hire Injaazh just for a strategy or audit sprint without a build retainer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every strategy track (Digital Transformation, Business Intelligence, or UX Audits) is scoped as a standalone, fixed-timeline engagement. You walk away with full ownership of every diagram, spec, and dashboard — with zero obligation to hire us for implementation.",
            },
          },
          {
            "@type": "Question",
            name: "How is your strategy work different from traditional management consultancies?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Traditional consultancies hand you high-level slides written by people who do not write code or configure data pipelines. Our strategy sprints are led by senior engineers, analysts, and product designers — so every recommendation is technically feasible, costed realistically, and ready for sprint planning.",
            },
          },
          {
            "@type": "Question",
            name: "How long does a typical strategy or audit sprint take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most UX Audits and BI Foundations wrap in 10 to 14 days. Complex multi-system Digital Transformation roadmaps typically take 2 to 4 weeks depending on codebase and stakeholder count.",
            },
          },
          {
            "@type": "Question",
            name: "Will you work alongside our internal engineering or product team?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely. We treat your internal leads as partners — pairing with them during discovery, validating trade-offs together, and formatting deliverables directly into your existing Linear, Jira, Notion, or Figma workspace.",
            },
          },
          {
            "@type": "Question",
            name: "Should we start with Digital Transformation, Business Intelligence, or a UX Audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "If slow legacy code or manual operations block growth, start with Digital Transformation. If leadership lacks trustworthy revenue and attribution dashboards, start with Business Intelligence. If users drop off inside your live site or app, start with a UX Audit.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <StrategyClient />
    </>
  );
}
