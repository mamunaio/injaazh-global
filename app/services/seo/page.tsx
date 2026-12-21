import type { Metadata } from "next";
import SeoClient from "@/components/services/SeoClient";

const title = "SEO Services: Technical, Keyword & Local SEO | INJAAZH";
const description =
  "Technical SEO, keyword strategy and local SEO for businesses targeting customers in the US, UK, Canada and Australia, with clear monthly reporting.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/seo" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/seo",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/aka-moving.png", alt: "AKA Moving website with local SEO by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/aka-moving.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function SEOPage() {
  return <SeoClient />;
}
