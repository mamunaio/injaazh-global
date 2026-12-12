import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Intelligence, Data Warehousing & Live Dashboards | INJAAZH",
  description:
    "Unify GA4, ad spend, CRM pipeline, and Stripe billing into BigQuery or PostgreSQL with live executive BI dashboards.",
};

export default function BusinessIntelligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
