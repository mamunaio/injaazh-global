import BusinessIntelligenceClient from "@/components/services/BusinessIntelligenceClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Intelligence, Data Warehousing & Live Dashboards | INJAAZH",
  description:
    "Unify GA4, ad spend, CRM pipeline, and Stripe billing into BigQuery or PostgreSQL with live executive Looker Studio and Metabase dashboards — launched in 14 days.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/business-intelligence",
  },
  openGraph: {
    title: "Business Intelligence, Data Warehousing & Live Dashboards | INJAAZH",
    description:
      "End manual CSV reporting. Server-side GA4 tracking, clean SQL/dbt models, true CAC attribution, and real-time executive KPI dashboards hosted inside your own accounts.",
    url: "https://injaazh.com/services/strategy/business-intelligence",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/strategy.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Business Intelligence & Executive KPI Dashboards",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Intelligence, Data Warehousing & Live Dashboards | INJAAZH",
    description:
      "End manual CSV reporting. Server-side GA4 tracking, clean SQL/dbt models, true CAC attribution, and real-time executive KPI dashboards hosted inside your own accounts.",
    images: ["https://injaazh.com/assets/services/strategy.jpg"],
  },
};

export default function BusinessIntelligencePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://injaazh.com/services/strategy/business-intelligence#service",
        name: "Business Intelligence, Data Warehousing & Live Dashboards",
        provider: {
          "@type": "Organization",
          name: "INJAAZH",
          url: "https://injaazh.com",
        },
        description:
          "Server-side GA4 event pipelines, BigQuery and PostgreSQL data modeling, CRM and Stripe revenue attribution, and role-specific live executive BI dashboards.",
        url: "https://injaazh.com/services/strategy/business-intelligence",
        areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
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
          {
            "@type": "ListItem",
            position: 4,
            name: "Business Intelligence",
            item: "https://injaazh.com/services/strategy/business-intelligence",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do we need a dedicated data engineering team to maintain what you build?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. We design lean, managed pipelines using BigQuery or PostgreSQL, automated connectors, and clean SQL models hosted inside your own accounts. Most clients run the entire stack effortlessly with minimal monthly cloud cost and zero full-time data hires.",
            },
          },
          {
            "@type": "Question",
            name: "Which BI dashboard tools do you build on?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We match the tool to your team's workflow — typically Looker Studio for fast, free Google-ecosystem sharing, Metabase for self-service SQL exploration, or a custom Next.js internal portal when you want embedded telemetry inside your own product.",
            },
          },
          {
            "@type": "Question",
            name: "Can you fix our broken GA4 and ad attribution before building dashboards?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — in fact, we insist on it. Dashboards built on broken event tracking only visualize bad numbers faster. Stage one of every BI sprint audits and repairs your GA4, server-side GTM, and UTM capture before modeling starts.",
            },
          },
          {
            "@type": "Question",
            name: "How long does it take to launch our first live executive dashboard?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most BI Foundation sprints go from initial source audit to a verified, live executive dashboard in 14 days. Larger multi-entity or enterprise warehouse rollouts typically take 3 to 4 weeks.",
            },
          },
          {
            "@type": "Question",
            name: "Who owns the warehouse, SQL models, and dashboards after handover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You own 100% of everything. Every BigQuery project, connector, SQL repository, and dashboard is created directly inside your organization's accounts with full documentation and team training.",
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
      <BusinessIntelligenceClient />
    </>
  );
}
