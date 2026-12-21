import type { Metadata } from "next";
import StrategyClient from "@/components/services/StrategyClient";

const title = "Strategy: UX Audits, Dashboards & Digital Transformation | INJAAZH";
const description =
  "UX audits, reporting dashboards and digital transformation plans that show what is holding your business back and what to do next.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/strategy" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/strategy",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/odyssey.png", alt: "Odyssey platform built by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/odyssey.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function StrategyPage() {
  return <StrategyClient />;
}
