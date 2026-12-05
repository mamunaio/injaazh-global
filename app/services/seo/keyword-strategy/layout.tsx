import type { Metadata } from "next";

const title = "Keyword Strategy, Search Intent & Content Mapping | INJAAZH";
const description = "Request a keyword strategy audit with INJAAZH. Review search intent, content gaps, page mapping, and priorities for your website.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/seo/keyword-strategy",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/seo/keyword-strategy",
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
