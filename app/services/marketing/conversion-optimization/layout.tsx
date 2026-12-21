import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
  description:
    "Analytics review, user research and A/B testing to turn more of your existing website visitors into leads and customers.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/conversion-optimization",
  },
  openGraph: {
    title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
    description:
      "Analytics review, user research and A/B testing to turn more of your existing website visitors into leads and customers.",
    url: "https://injaazh.com/services/marketing/conversion-optimization",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversion Rate Optimization (CRO) | Funnel & Revenue Optimization — Injaazh",
    description:
      "Analytics review, user research and A/B testing to turn more of your existing website visitors into leads and customers.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
