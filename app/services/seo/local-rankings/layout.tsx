import type { Metadata } from "next";

const title = "Local SEO & Google Map Pack Rankings | Injaazh";
const description =
  "Win the top three Google Map Pack positions with clean Google Business Profile tuning, NAP citation parity, authentic city landing pages, and genuine review workflows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/seo/local-rankings",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/seo/local-rankings",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/seo.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Local SEO and Google Map Pack Rankings",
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

export default function LocalRankingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
