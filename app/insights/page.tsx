import { Metadata } from "next";
import { connection } from "next/server";
import InsightsClient from "@/components/InsightsClient";
import { getInsightCards } from "@/lib/insightsData";

export const metadata: Metadata = {
  title: "Insights & Strategy | Engineering Global Market Dominance | Injaazh",
  description: "Explorations into the intersection of full-service digital strategy, engineering excellence, and global market dominance by Injaazh.",
  keywords: ["Digital Strategy", "Enterprise Engineering", "SEO Insights", "UI/UX Case Studies", "Headless Architecture"],
  alternates: {
    canonical: "https://injaazh.com/insights",
  },
  openGraph: {
    title: "Insights & Strategy | Injaazh",
    description: "Explorations into the intersection of full-service digital strategy, engineering excellence, and global market dominance.",
    url: "https://injaazh.com/insights",
    type: "website",
  },
};

export default async function InsightsPage() {
  await connection();
  const cards = getInsightCards();
  const categories = [
    "All",
    ...Array.from(new Set(cards.map((c) => c.category))),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Injaazh Insights",
    "description": "Expert insights on web development, SEO, digital marketing, and content strategy for businesses scaling in the US, UK & Australia.",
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
