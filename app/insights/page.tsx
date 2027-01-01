import { Metadata } from "next";
import { connection } from "next/server";
import InsightsClient from "@/components/InsightsClient";
import { archiveTitle, archiveDescription, getEditorialCards } from "./editorial";

export const metadata: Metadata = {
  title: archiveTitle,
  description: archiveDescription,
  alternates: {
    canonical: "https://injaazh.com/insights",
  },
  openGraph: {
    title: archiveTitle,
    description: archiveDescription,
    url: "https://injaazh.com/insights",
    type: "website",
  },
};

export default async function InsightsPage() {
  await connection();
  const cards = getEditorialCards();
  const categories = [
    "All",
    ...Array.from(new Set(cards.map((c) => c.category))),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Injaazh Insights",
    "description": archiveDescription,
    "url": "https://injaazh.com/insights",
    "publisher": {
      "@type": "Organization",
      "name": "Injaazh",
      "logo": {
        "@type": "ImageObject",
        "url": "https://injaazh.com/assets/logo.webp"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InsightsClient posts={cards} categories={categories} />
    </>
  );
}
