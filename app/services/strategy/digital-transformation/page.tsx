import DigitalTransformationClient from "@/components/services/DigitalTransformationClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Transformation & Legacy Modernization | INJAAZH",
  description:
    "Phased legacy modernization, cloud-native architecture, and API workflow automation for growing teams across the US, UK, and global markets — engineered for zero-downtime cutovers.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/digital-transformation",
  },
  openGraph: {
    title: "Digital Transformation & Legacy Modernization | INJAAZH",
    description:
      "Replace aging codebases and manual spreadsheet loops with resilient cloud architectures via phased strangler-fig rollouts and 3-year TCO clarity.",
    url: "https://injaazh.com/services/strategy/digital-transformation",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/strategy.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Digital Transformation & Legacy Modernization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Transformation & Legacy Modernization | INJAAZH",
    description:
      "Replace aging codebases and manual spreadsheet loops with resilient cloud architectures via phased strangler-fig rollouts and 3-year TCO clarity.",
    images: ["https://injaazh.com/assets/services/strategy.jpg"],
  },
};

export default function DigitalTransformationPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://injaazh.com/services/strategy/digital-transformation#service",
        name: "Digital Transformation & Legacy Modernization",
        provider: {
          "@type": "Organization",
          name: "INJAAZH",
          url: "https://injaazh.com",
        },
        description:
          "Phased legacy modernization, cloud-native architecture blueprints, API workflow orchestration, and zero-trust security hardening for growing organizations.",
        url: "https://injaazh.com/services/strategy/digital-transformation",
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
            name: "Digital Transformation",
            item: "https://injaazh.com/services/strategy/digital-transformation",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do we have to take our product offline to migrate off a legacy stack?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. We use the strangler-fig migration pattern — routing one workflow or service at a time to the new architecture behind feature flags and dual-write database sync. Customers stay online throughout, and every release has a tested rollback switch.",
            },
          },
          {
            "@type": "Question",
            name: "Can we hire Injaazh only for the transformation audit and roadmap, then build internally?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Many teams bring us in for a fixed 3-to-4-week architecture audit and modernization blueprint. You receive every diagram, TCO spreadsheet, and Linear/Jira implementation ticket with full ownership and zero obligation to retain us for execution.",
            },
          },
          {
            "@type": "Question",
            name: "How do you decide what to modernize first versus what to leave alone?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We score each legacy module by maintenance drag, outage risk, security exposure, and business bottleneck. Anything stable and low-cost stays untouched until later; we modernize the components blocking revenue or engineering velocity first.",
            },
          },
          {
            "@type": "Question",
            name: "What happened in your Scalia Domain modernization project?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Scalia Domain was running a domain registrar on fragmented legacy infrastructure with manual renewals and no automated alerts. We rebuilt the platform in phases on Next.js, Node.js, PostgreSQL, and Redis — adding an automated Telegram renewal notification bot with zero-downtime cutover.",
            },
          },
          {
            "@type": "Question",
            name: "How do you prevent cloud bills from spiking after moving to modern infrastructure?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Before provisioning anything, we model 3-year total cost of ownership against your real traffic and data volume. We avoid over-engineered clusters in favor of right-sized managed databases, edge caching, and spend alerts.",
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
      <DigitalTransformationClient />
    </>
  );
}
