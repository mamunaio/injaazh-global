import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
  description:
    "ROI-focused Google Ads, Performance Max, and Meta advertising campaigns engineered for maximum return on ad spend and rapid global customer acquisition.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/ppc-campaigns",
  },
  openGraph: {
    title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
    description:
      "ROI-focused Google Ads, Performance Max, and Meta advertising campaigns engineered for maximum return on ad spend and rapid global customer acquisition.",
    url: "https://injaazh.com/services/marketing/ppc-campaigns",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
    description:
      "ROI-focused Google Ads, Performance Max, and Meta advertising campaigns engineered for maximum return on ad spend and rapid global customer acquisition.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
