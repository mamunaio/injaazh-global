import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
  description:
    "Enterprise digital transformation roadmaps replacing legacy architecture with modern, agile cloud solutions engineered for scalable market leadership.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/digital-transformation",
  },
  openGraph: {
    title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
    description:
      "Enterprise digital transformation roadmaps replacing legacy architecture with modern, agile cloud solutions engineered for scalable market leadership.",
    url: "https://injaazh.com/services/strategy/digital-transformation",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
    description:
      "Enterprise digital transformation roadmaps replacing legacy architecture with modern, agile cloud solutions engineered for scalable market leadership.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
