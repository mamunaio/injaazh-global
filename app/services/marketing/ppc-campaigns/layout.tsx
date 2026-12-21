import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
  description:
    "Google Ads and Meta Ads campaigns set up, tracked and managed around the leads and sales that matter to your business.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/ppc-campaigns",
  },
  openGraph: {
    title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
    description:
      "Google Ads and Meta Ads campaigns set up, tracked and managed around the leads and sales that matter to your business.",
    url: "https://injaazh.com/services/marketing/ppc-campaigns",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Campaign Management | Google Ads & Meta Performance Marketing — Injaazh",
    description:
      "Google Ads and Meta Ads campaigns set up, tracked and managed around the leads and sales that matter to your business.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
