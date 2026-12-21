import type { Metadata } from "next";
import UiUxDesignClient from "@/components/services/UiUxDesignClient";

const title = "UI/UX Design: Websites, Apps & Design Systems | INJAAZH";
const description =
  "Website and app design in Figma, from research and wireframes to design systems, brand identity and motion, with clean handoff to developers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://injaazh.com/services/ui-ux-design" },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/ui-ux-design",
    siteName: "INJAAZH",
    images: [{ url: "https://injaazh.com/assets/nexus_esports.png", alt: "Nexus Esports website designed by INJAAZH" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/nexus_esports.png"],
  },
};

// Structured data (Service, BreadcrumbList, FAQPage) is rendered by PillarPage.
export default function UiUxDesignPage() {
  return <UiUxDesignClient />;
}
