import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
  description:
    "Transforming disparate datasets into real-time business intelligence dashboards and predictive models for high-confidence strategic decision-making.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/business-intelligence",
  },
  openGraph: {
    title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
    description:
      "Transforming disparate datasets into real-time business intelligence dashboards and predictive models for high-confidence strategic decision-making.",
    url: "https://injaazh.com/services/strategy/business-intelligence",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
    description:
      "Transforming disparate datasets into real-time business intelligence dashboards and predictive models for high-confidence strategic decision-making.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
