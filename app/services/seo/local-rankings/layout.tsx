import type { Metadata } from "next";

const title = "Local SEO Audits & Business Profile Reviews | INJAAZH";
const description = "Review local visibility with INJAAZH, including Google Business Profile, location pages, business listings, and reporting.";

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
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
