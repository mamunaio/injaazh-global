import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
  description:
    "Dashboards and reporting that bring your website, marketing and sales data into one place, so decisions are based on clear numbers.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/business-intelligence",
  },
  openGraph: {
    title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
    description:
      "Dashboards and reporting that bring your website, marketing and sales data into one place, so decisions are based on clear numbers.",
    url: "https://injaazh.com/services/strategy/business-intelligence",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Intelligence & Data Architecture | Actionable Enterprise Analytics — Injaazh",
    description:
      "Dashboards and reporting that bring your website, marketing and sales data into one place, so decisions are based on clear numbers.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
