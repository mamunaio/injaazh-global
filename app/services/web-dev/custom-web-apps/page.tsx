import CustomWebAppsClient from "@/components/services/CustomWebAppsClient";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/web-dev/custom-web-apps#service",
      name: "Custom Web App Development, SaaS & Internal Tools",
      serviceType: "Custom Software & SaaS Engineering",
      provider: {
        "@type": "Organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
      },
      description:
        "Full-stack custom web applications, multi-tenant SaaS products, client portals, internal ops tools, and resilient API integrations engineered with TypeScript, Next.js, Node.js, and PostgreSQL.",
      url: "https://injaazh.com/services/web-dev/custom-web-apps",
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
          name: "Web Engineering",
          item: "https://injaazh.com/services/web-dev",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Custom Web Apps & SaaS",
          item: "https://injaazh.com/services/web-dev/custom-web-apps",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does it take to build a custom web app or SaaS MVP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A focused internal tool, client portal, or first-release SaaS MVP typically reaches a usable beta in 6 to 8 weeks and full production launch in 8 to 12 weeks.",
          },
        },
        {
          "@type": "Question",
          name: "Who owns the source code, database schema, and cloud infrastructure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You own 100% of the custom codebase and IP. We develop directly inside your GitHub or GitLab organization and deploy to your own AWS, Vercel, or cloud accounts.",
          },
        },
        {
          "@type": "Question",
          name: "Can you take over or modernize an existing legacy codebase?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We start with a short codebase audit to inspect dependencies, database queries, auth patterns, and test coverage, then advise honestly whether incremental refactoring or a staged rewrite makes better sense.",
          },
        },
      ],
    },
  ],
};

export default function CustomWebAppsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <CustomWebAppsClient />
    </>
  );
}
