import type { Metadata } from "next";

const title = "Keyword Strategy, Search Intent & Topic Clusters | Injaazh";
const description =
  "Map commercial search intent 1-to-1 to your URLs with Injaazh. Competitor gap analysis, hub-and-spoke topic clusters, and writer-ready SEO briefs built to convert.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/seo/keyword-strategy",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/seo/keyword-strategy",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/seo.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Keyword Strategy and Search Intent Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/seo.jpg"],
  },
};

export default function KeywordStrategyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
