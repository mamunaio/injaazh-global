import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
  description:
    "Data-backed CRO programs, behavioral heatmaps, and A/B split-testing frameworks that turn existing website visitors into high-value paying customers.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/conversion-optimization",
  },
  openGraph: {
    title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
    description:
      "Data-backed CRO programs, behavioral heatmaps, and A/B split-testing frameworks that turn existing website visitors into high-value paying customers.",
    url: "https://injaazh.com/services/marketing/conversion-optimization",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
    description:
      "Data-backed CRO programs, behavioral heatmaps, and A/B split-testing frameworks that turn existing website visitors into high-value paying customers.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
