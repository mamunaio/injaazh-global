import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance Marketing, PPC, CRO & Growth Automation | Injaazh",
  description:
    "Full-funnel performance marketing across Google Ads, Meta Ads, conversion rate optimization, server-side tracking, and CRM growth automation.",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
