import type { Metadata } from "next";
import AgencyClient from "@/components/AgencyClient";

export const metadata: Metadata = {
  title: "About INJAAZH | Senior Digital Strategy, Design & Engineering Studio",
  description:
    "Injaazh is a founder-led digital studio bringing strategy, UI/UX design, Next.js engineering, technical SEO, and performance marketing together for clients across the US, UK, Canada, Australia, and worldwide.",
  keywords: [
    "Injaazh Global",
    "Digital Product Studio",
    "Next.js Engineering Agency",
    "UI/UX Design Systems",
    "Technical SEO Agency",
    "B2B SaaS Development",
    "Headless Commerce",
  ],
  alternates: {
    canonical: "https://injaazh.com/agency",
  },
  openGraph: {
    title: "About INJAAZH | Senior Digital Strategy, Design & Engineering Studio",
    description:
      "Founder-led digital studio uniting strategy, UI/UX, full-stack engineering, and growth under one senior squad — zero junior handoffs, 100% client IP ownership.",
    url: "https://injaazh.com/agency",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "INJAAZH — Global Digital Strategy, Design & Engineering Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About INJAAZH | Senior Digital Strategy, Design & Engineering Studio",
    description:
      "Founder-led digital studio uniting strategy, UI/UX, full-stack engineering, and growth under one senior squad.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function AgencyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://injaazh.com/agency#organization",
        name: "INJAAZH",
        url: "https://injaazh.com/agency",
        image: "https://injaazh.com/og-image.png",
        description:
          "Founder-led global digital studio offering Next.js engineering, UI/UX design systems, technical SEO, performance marketing, content, and digital strategy.",
        founder: {
          "@type": "Person",
          name: "Md Mamun Hossain",
          url: "https://injaazh.com/team/md-mamun-hossain",
        },
        areaServed: ["US", "GB", "CA", "AU", "AE", "Worldwide"],
        sameAs: [
          "https://twitter.com/injaazh",
          "https://linkedin.com/company/injaazh",
        ],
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
            name: "Agency",
            item: "https://injaazh.com/agency",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Where is Injaazh based and which timezones do you support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Injaazh operates as an async-first global studio serving clients across the US, UK, Canada, Australia, Europe, and the Middle East. We maintain daily overlap windows with both North American and European business hours alongside fast async Slack and Loom updates.",
            },
          },
          {
            "@type": "Question",
            name: "Who actually works on our project after we sign?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The exact senior engineers, product designers, and growth specialists you meet during discovery. We do not hand projects off to junior teams or outsource work behind the scenes.",
            },
          },
          {
            "@type": "Question",
            name: "Can we engage Injaazh for a single discipline, or do we need a full-service bundle?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can start with any single track — such as a Next.js rebuild, a 10-day UX Audit, a Technical SEO sprint, or a Design System — and only expand into other disciplines if and when it makes business sense.",
            },
          },
          {
            "@type": "Question",
            name: "How do you price projects — fixed scope or monthly retainers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Both. Defined launches (websites, headless commerce, audits, brand systems) are scoped with fixed milestone pricing. Ongoing product engineering, SEO, and growth partnerships run on transparent monthly squad retainers with no long-term lock-in.",
            },
          },
          {
            "@type": "Question",
            name: "Do we keep full ownership of all code, designs, and ad accounts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, 100%. Every Git repository, Figma file, analytics property, and cloud account is created inside your organization's accounts so you retain complete control from day one.",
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
      <AgencyClient />
    </>
  );
}
