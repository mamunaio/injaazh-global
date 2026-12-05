import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
  description:
    "Crafting compelling brand narratives, messaging architectures, and positioning frameworks that emotionally connect with audiences and outshine competitors.",
  alternates: {
    canonical: "https://injaazh.com/services/content/brand-narrative",
  },
  openGraph: {
    title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
    description:
      "Crafting compelling brand narratives, messaging architectures, and positioning frameworks that emotionally connect with audiences and outshine competitors.",
    url: "https://injaazh.com/services/content/brand-narrative",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Narrative & Positioning | Strategic Storytelling Architecture — Injaazh",
    description:
      "Crafting compelling brand narratives, messaging architectures, and positioning frameworks that emotionally connect with audiences and outshine competitors.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
