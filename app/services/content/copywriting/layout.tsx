import type { Metadata } from "next";

const title = "Conversion Copywriting | Website, Landing Pages & Email — Injaazh";
const description =
  "Voice-of-customer website copy, message-matched landing pages, pricing tables, lifecycle emails, and UI micro-copy delivered Figma-ready with A/B headline variants.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/content/copywriting",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/content/copywriting",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/content.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Conversion Copywriting Studio",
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

export default function CopywritingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
