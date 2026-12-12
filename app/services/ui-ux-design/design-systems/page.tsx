import DesignSystemsClient from "@/components/services/DesignSystemsClient";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/ui-ux-design/design-systems#service",
      name: "Design Systems, Figma Libraries & React Component Kits",
      serviceType: "UI Design Systems & Token Architecture",
      provider: {
        "@type": "Organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
      },
      description:
        "Tokenized Figma component libraries, dual light/dark theme variables, accessible React & Tailwind UI primitives, and living documentation built for scaling product teams.",
      url: "https://injaazh.com/services/ui-ux-design/design-systems",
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
          name: "Product & UI/UX Design",
          item: "https://injaazh.com/services/ui-ux-design",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Design Systems",
          item: "https://injaazh.com/services/ui-ux-design/design-systems",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can we scope Figma only, or both Figma and coded React components?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Either works. Some teams only need a tokenized Figma library while others ask us to ship both Figma and the matching React/Tailwind + Storybook package so design and code stay aligned from day one.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to build a practical design system?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A focused Figma token and core component kit (40–60 components) typically takes 3 to 4 weeks. Adding a coded React/Storybook library and migrating key product screens generally runs 5 to 8 weeks.",
          },
        },
        {
          "@type": "Question",
          name: "Can you build a design system on top of our existing app without a full rewrite?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Gradual adoption is usually the smartest path. We align new tokens with your current Tailwind or CSS setup so your team can swap in standardized components screen by screen.",
          },
        },
      ],
    },
  ],
};

export default function DesignSystemsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <DesignSystemsClient />
    </>
  );
}
