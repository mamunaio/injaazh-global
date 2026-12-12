import type { Metadata } from "next";

const title = "Brand Narrative, Positioning & Tone of Voice Systems | Injaazh";
const description =
  "Align founders, sales, and marketing around one sharp category story. Positioning thesis, ICP messaging matrix, practical voice playbook, and pitch deck narrative in 3 weeks.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/content/brand-narrative",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/content/brand-narrative",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/content.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Brand Narrative and Positioning Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/content.jpg"],
  },
};

export default function BrandNarrativeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
