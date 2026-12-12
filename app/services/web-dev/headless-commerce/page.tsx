import HeadlessCommerceClient from "@/components/services/HeadlessCommerceClient";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://injaazh.com/services/web-dev/headless-commerce#service",
      name: "Headless Commerce Development & Shopify Plus Storefronts",
      serviceType: "Headless E-Commerce Engineering",
      provider: {
        "@type": "Organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
      },
      description:
        "Decoupled Next.js and Shopify Hydrogen storefronts built for sub-second product browsing, instant faceted search, multi-currency retail, and zero-downtime migrations.",
      url: "https://injaazh.com/services/web-dev/headless-commerce",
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
          name: "Headless Commerce",
          item: "https://injaazh.com/services/web-dev/headless-commerce",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Should every Shopify store go headless, or is a standard theme sometimes better?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A standard Shopify Online Store 2.0 theme is often the smarter choice for early-stage brands or small teams without engineering support. Headless pays off once slow mobile load times affect paid ad ROAS, when you outgrow theme layouts and app scripts, or when running multi-region or complex catalogs.",
          },
        },
        {
          "@type": "Question",
          name: "Will our team still use the normal Shopify or BigCommerce admin every day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Your operations team continues managing products, inventory, pricing, refunds, and fulfillment in the exact same backend admin while marketing pages live in Sanity, Contentful, or Shopify Metaobjects.",
          },
        },
        {
          "@type": "Question",
          name: "How do you protect our product and collection Google rankings during migration?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We crawl every live product, collection, and editorial URL before building, preserve clean URL structures wherever possible, map changed paths with tested 301 redirects, and verify Product/Offer JSON-LD schema on staging before launch.",
          },
        },
      ],
    },
  ],
};

export default function HeadlessCommercePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HeadlessCommerceClient />
    </>
  );
}
