import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
  description:
    "Blog articles, guides and long-form content researched and written for your audience and the search terms they use.",
  alternates: {
    canonical: "https://injaazh.com/services/content/editorial-writing",
  },
  openGraph: {
    title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
    description:
      "Blog articles, guides and long-form content researched and written for your audience and the search terms they use.",
    url: "https://injaazh.com/services/content/editorial-writing",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
    description:
      "Blog articles, guides and long-form content researched and written for your audience and the search terms they use.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
