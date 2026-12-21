import type { Metadata } from "next";
import WebDevClient from "@/components/services/WebDevClient";

const title = "Web Development: Next.js & WordPress Websites | INJAAZH";
const description =
  "Fast, secure websites, online stores and web apps built with Next.js and WordPress for businesses in the US, UK, Canada and Australia.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/web-dev" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/web-dev",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/tuss.png", alt: "The Ultrasound Source website built by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/tuss.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function WebDevPage() {
  return <WebDevClient />;
}
