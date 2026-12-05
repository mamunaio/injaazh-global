import type { Metadata } from "next";

const title = "Technical SEO Audits, Crawlability & Page Experience | INJAAZH";
const description = "Request a technical SEO audit with INJAAZH. Review crawlability, indexing, rendering, and page experience with a prioritized fix plan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/seo/technical-audits",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/seo/technical-audits",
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
