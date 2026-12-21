import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
  description:
    "Planning and delivering the move from manual processes and outdated systems to modern websites, tools and workflows.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/digital-transformation",
  },
  openGraph: {
    title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
    description:
      "Planning and delivering the move from manual processes and outdated systems to modern websites, tools and workflows.",
    url: "https://injaazh.com/services/strategy/digital-transformation",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Transformation Strategy | Modernization & Cloud Roadmaps — Injaazh",
    description:
      "Planning and delivering the move from manual processes and outdated systems to modern websites, tools and workflows.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
