import NextJsArchitecturesClient from "@/components/services/NextJsArchitecturesClient";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/web-dev/nextjs-architectures#service",
      name: "Next.js Architecture, Development & Migration",
      serviceType: "Next.js Web Engineering",
      provider: {
        "@type": "Organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
      },
      description:
        "Production Next.js App Router development, Server Components architecture, tag-based caching, and zero-downtime migrations for teams scaling on Vercel, AWS, or Docker.",
      url: "https://injaazh.com/services/web-dev/nextjs-architectures",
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
          name: "Next.js Architectures",
          item: "https://injaazh.com/services/web-dev/nextjs-architectures",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do we have to host on Vercel, or can we deploy on AWS or Docker?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You are not locked into Vercel. We configure standalone Next.js builds for Vercel, Docker, AWS ECS, Cloudflare, and self-managed Linux servers with image optimization and shared cache handlers.",
          },
        },
        {
          "@type": "Question",
          name: "Will migrating from WordPress or Pages Router hurt our Google rankings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not when redirects and metadata are handled methodically. We crawl your live site before launch, map every indexed URL with 301 rules, verify canonicals and structured data on staging, and monitor Search Console after cutover.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a typical Next.js architecture build or migration take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most marketing sites, B2B web platforms, and structured CMS rebuilds take 4 to 6 weeks from approved design to launch. Larger multi-region commerce or authenticated SaaS migrations typically run 6 to 10 weeks.",
          },
        },
      ],
    },
  ],
};

export default function NextJsArchitecturesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <NextJsArchitecturesClient />
    </>
  );
}
