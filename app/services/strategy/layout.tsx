import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Strategy Services | Transformation, BI & UX Audits — INJAAZH",
  description:
    "Builder-led digital strategy for companies across the US, UK, Canada & Australia. Phased transformation roadmaps, executive BI dashboards, and UX audits.",
};

export default function StrategyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
