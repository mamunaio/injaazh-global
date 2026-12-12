import TechnicalAuditsClient from "@/components/services/TechnicalAuditsClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Technical SEO Audits & Core Web Vitals",
  serviceType: "Technical SEO Audit, Crawl Budget Optimization, Core Web Vitals Engineering",
  description:
    "Engineering-led technical SEO audits covering crawlability, indexation, Next.js/React SSR rendering, Core Web Vitals (LCP, INP, CLS), and validated JSON-LD schema graphs.",
  url: "https://injaazh.com/services/seo/technical-audits",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/seo/technical-audits",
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
      name: "SEO",
      item: "https://injaazh.com/services/seo",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Technical Audits",
      item: "https://injaazh.com/services/seo/technical-audits",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is this different from running Semrush, Ahrefs, or Screaming Frog ourselves?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Automated crawlers flag hundreds of low-value warnings while missing architectural issues like Next.js hydration mismatches, faceted crawl traps, or misconfigured edge caches. We manually verify root causes in your HTML, Search Console, and CrUX field metrics.",
      },
    },
    {
      "@type": "Question",
      name: "What access do you need to run a technical SEO audit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can start with your public URL alone, and recommend read-only access to Google Search Console and GA4 (plus Cloudflare or server logs if available) for the deepest findings.",
      },
    },
    {
      "@type": "Question",
      name: "Can your team implement the technical fixes after the audit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We can either hand Jira/Linear-ready tickets to your internal developers or ship fixes directly via pull requests on Next.js, React, Shopify, and WordPress.",
      },
    },
    {
      "@type": "Question",
      name: "Should we run a technical audit before a website redesign or domain migration?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — auditing before launch lets us map 1-to-1 redirects, preserve high-authority URLs, verify SSR output on staging, and prevent post-redesign organic traffic drops.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a complete technical SEO audit take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most sites under 25,000 URLs are audited, documented, and walked through with your team within 10 to 14 days. Larger enterprise or multi-region catalogs typically take 2 to 3 weeks.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function TechnicalAuditsPage() {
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
      <TechnicalAuditsClient />
    </>
  );
}
