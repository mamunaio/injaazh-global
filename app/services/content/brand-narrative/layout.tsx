import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
  description:
    "Brand story, positioning and messaging that explain who you help, how and why customers should choose you.",
  alternates: {
    canonical: "https://injaazh.com/services/content/brand-narrative",
  },
  openGraph: {
    title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
    description:
      "Brand story, positioning and messaging that explain who you help, how and why customers should choose you.",
    url: "https://injaazh.com/services/content/brand-narrative",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
    description:
      "Brand story, positioning and messaging that explain who you help, how and why customers should choose you.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
