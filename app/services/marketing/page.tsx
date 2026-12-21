import type { Metadata } from "next";
import MarketingClient from "@/components/services/MarketingClient";

const title = "Marketing: Google Ads, Meta Ads & CRO | INJAAZH";
const description =
  "Google and Meta ad campaigns, conversion optimisation and marketing automation, with tracking set up first so you can see which spend brings leads.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/marketing" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/marketing",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/montreal-moving-featured.png", alt: "Montreal Moving website built by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/montreal-moving-featured.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function MarketingPage() {
  return <MarketingClient />;
}
