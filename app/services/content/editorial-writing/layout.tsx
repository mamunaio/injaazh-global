import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
  description:
    "Authoritative editorial articles, whitepapers, and thought leadership content engineered to establish industry authority and compound organic search equity.",
  alternates: {
    canonical: "https://injaazh.com/services/content/editorial-writing",
  },
  openGraph: {
    title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
    description:
      "Authoritative editorial articles, whitepapers, and thought leadership content engineered to establish industry authority and compound organic search equity.",
    url: "https://injaazh.com/services/content/editorial-writing",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Writing & Thought Leadership | Authoritative Content Production — Injaazh",
    description:
      "Authoritative editorial articles, whitepapers, and thought leadership content engineered to establish industry authority and compound organic search equity.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
