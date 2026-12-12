import WorkClient from "@/components/WorkClient";
import { Metadata } from "next";
import { connection } from "next/server";
import { catalogProjects } from "@/lib/projectsData";

export const metadata: Metadata = {
  title: "Featured Work & Case Studies | INJAAZH",
  description:
    "Explore our portfolio of high-performance Next.js websites, technical SEO transformations, and enterprise digital solutions built by INJAAZH.",
  alternates: {
    canonical: "https://injaazh.com/work",
  },
  openGraph: {
    title: "Featured Work & Case Studies | INJAAZH",
    description:
      "Explore our portfolio of high-performance Next.js websites, technical SEO transformations, and enterprise digital solutions built by INJAAZH.",
    url: "https://injaazh.com/work",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/themes_jet_final.webp",
        width: 1200,
        height: 630,
        alt: "INJAAZH Featured Work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Featured Work & Case Studies | INJAAZH",
    description:
      "Explore our portfolio of high-performance Next.js websites, technical SEO transformations, and enterprise digital solutions built by INJAAZH.",
    images: ["https://injaazh.com/assets/themes_jet_final.webp"],
  },
};

export default async function WorkPage() {
  await connection();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://injaazh.com/work/#webpage",
    name: "Featured Work & Case Studies",
    description:
      "Explore our portfolio of high-performance Next.js websites, technical SEO transformations, and enterprise digital solutions built by INJAAZH.",
    url: "https://injaazh.com/work",
    isPartOf: {
      "@id": "https://injaazh.com/#website",
    },
    publisher: {
      "@type": "Organization",
      name: "INJAAZH",
      url: "https://injaazh.com",
    },
    numberOfItems: catalogProjects.length,
    breadcrumb: {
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
          name: "Work",
          item: "https://injaazh.com/work",
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <WorkClient />
    </>
  );
}
