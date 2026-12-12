import type { Metadata } from "next";

const title = "PPC Campaign Management | Google, Meta & LinkedIn Ads — Injaazh";
const description =
  "Profit-led Google Search, Shopping, Meta, and LinkedIn ad campaigns with server-side GTM, Meta CAPI, offline CRM conversion sync, and live Looker Studio ROAS tracking.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/marketing/ppc-campaigns",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/marketing/ppc-campaigns",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/marketing.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh PPC Campaign Management and Paid Acquisition",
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

export default function PpcCampaignsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
