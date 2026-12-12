import type { Metadata } from "next";

const title = "Conversion Rate Optimization (CRO) & A/B Testing | Injaazh";
const description =
  "Turn more existing clicks into buyers with GA4 funnel diagnostics, session replays, sub-second landing page UX, and statistically rigorous zero-flicker A/B testing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/marketing/conversion-optimization",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/marketing/conversion-optimization",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/marketing.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Conversion Rate Optimization and A/B Testing",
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

export default function ConversionOptimizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
