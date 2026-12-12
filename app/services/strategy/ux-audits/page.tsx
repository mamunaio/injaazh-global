import UxAuditsClient from "@/components/services/UxAuditsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UX Audits, Heuristic Reviews & WCAG 2.2 AA Testing | INJAAZH",
  description:
    "10-day evidence-led UX audits for SaaS, e-commerce, and B2B websites. Screen-by-screen heuristics, Microsoft Clarity session replays, manual WCAG 2.2 AA checks, and Figma fix prototypes.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/ux-audits",
  },
  openGraph: {
    title: "UX Audits, Heuristic Reviews & WCAG 2.2 AA Testing | INJAAZH",
    description:
      "Pinpoint usability traps, mobile glitches, and accessibility barriers leaking conversions — delivered with P0/P1/P2 priorities and Figma fix prototypes in 10 days.",
    url: "https://injaazh.com/services/strategy/ux-audits",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/strategy.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH UX Audits & WCAG 2.2 AA Accessibility Diagnostics",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UX Audits, Heuristic Reviews & WCAG 2.2 AA Testing | INJAAZH",
    description:
      "Pinpoint usability traps, mobile glitches, and accessibility barriers leaking conversions — delivered with P0/P1/P2 priorities and Figma fix prototypes in 10 days.",
    images: ["https://injaazh.com/assets/services/strategy.jpg"],
  },
};

export default function UxAuditsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://injaazh.com/services/strategy/ux-audits#service",
        name: "UX Audits, Heuristic Reviews & WCAG 2.2 AA Testing",
        provider: {
          "@type": "Organization",
          name: "INJAAZH",
          url: "https://injaazh.com",
        },
        description:
          "10-day evidence-led UX audits combining Nielsen heuristic evaluations, behavioral session replay analysis, manual WCAG 2.2 AA accessibility checks, and Figma fix prototypes.",
        url: "https://injaazh.com/services/strategy/ux-audits",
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
            name: "UX Audits",
            item: "https://injaazh.com/services/strategy/ux-audits",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What do we actually receive at the end of a 10-day UX Audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You receive an annotated screen-by-screen heuristic report, timestamped session replay clips, a manual WCAG 2.2 AA accessibility scorecard, a P0/P1/P2 priority matrix, high-fidelity Figma fix prototypes for your highest-impact screens, and ready-to-import Linear or Jira tickets.",
            },
          },
          {
            "@type": "Question",
            name: "Do we need existing analytics or heatmap tools installed before starting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. If you already run GA4, PostHog, Hotjar, or Microsoft Clarity, we plug right into your historical data. If not, we help you add lightweight tracking on day one while conducting our expert heuristic and real-device usability teardown in parallel.",
            },
          },
          {
            "@type": "Question",
            name: "How is a UX Audit different from a full website or product redesign?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A full redesign takes months and risks breaking what already works. A UX Audit takes 10 days and isolates the exact 10 to 20 friction points costing you signups, checkouts, or support hours — letting you fix high-ROI bottlenecks immediately without a costly rewrite.",
            },
          },
          {
            "@type": "Question",
            name: "Can your team implement the Figma fixes after the audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, if you want us to. Many clients hand our Figma prototypes and tickets directly to their internal engineers, while others ask our UI/UX and Next.js teams to ship the P0 fixes and verify the conversion lift.",
            },
          },
          {
            "@type": "Question",
            name: "Will the accessibility review help us pass enterprise procurement checks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We audit against WCAG 2.2 AA criteria using both automated tools and manual keyboard and screen-reader testing, documenting every failing element with exact code-level remediation steps your engineers can close quickly.",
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
      <UxAuditsClient />
    </>
  );
}
