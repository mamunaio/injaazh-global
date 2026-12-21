import type { Metadata } from "next";
import ContentClient from "@/components/services/ContentClient";

const title = "Content: Copywriting, Articles & Brand Messaging | INJAAZH";
const description =
  "Website copy, blog articles and brand messaging written in clear, natural English for customers in the US, UK, Canada and Australia.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/content" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/content",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/salam-medical.png", alt: "Salam Medical website by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/salam-medical.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function ContentPage() {
  return <ContentClient />;
}
