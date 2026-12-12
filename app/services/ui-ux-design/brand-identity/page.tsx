import BrandIdentityClient from "@/components/services/BrandIdentityClient";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/ui-ux-design/brand-identity#service",
      name: "Brand Identity Design & Visual Guidelines",
      serviceType: "Brand Identity & Visual System Design",
      provider: {
        "@type": "Organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
      },
      description:
        "Complete visual identities built for digital products and web teams: responsive logo suites, typography scales, WCAG AA light and dark color tokens, voice guidelines, and Brand Books.",
      url: "https://injaazh.com/services/ui-ux-design/brand-identity",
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
          name: "Brand Identity",
          item: "https://injaazh.com/services/ui-ux-design/brand-identity",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you refresh our brand without throwing away our existing logo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. If your current mark already has customer recognition, we can keep or subtly refine the logo geometry while upgrading the typography, color tokens, layout system, and templates around it.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a brand identity project typically take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A targeted visual refresh usually takes 2 to 3 weeks. A full brand identity from scratch — including positioning brief, visual directions, refinements, templates, and Brand Book — typically runs 4 to 5 weeks.",
          },
        },
        {
          "@type": "Question",
          name: "Do we own all final logo files and source designs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, 100% upon final payment. You receive all editable Figma files, vector SVGs, print PDFs, and raster exports.",
          },
        },
      ],
    },
  ],
};

export default function BrandIdentityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <BrandIdentityClient />
    </>
  );
}
