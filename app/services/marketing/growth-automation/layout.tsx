import type { Metadata } from "next";

const title = "Growth Automation, CRM Ops & Lifecycle Email | Injaazh";
const description =
  "Sub-2-minute lead routing, clean HubSpot/Pipedrive CRM automation, behavior-triggered email and SMS sequences, and error-monitored workflows built inside your own accounts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/marketing/growth-automation",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/marketing/growth-automation",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/marketing.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Growth Automation and CRM Lifecycle Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/marketing.jpg"],
  },
};

export default function GrowthAutomationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
