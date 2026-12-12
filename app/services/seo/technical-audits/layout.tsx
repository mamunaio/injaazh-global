import type { Metadata } from "next";

const title = "Technical SEO Audits, Crawlability & Core Web Vitals | Injaazh";
const description =
  "Request an engineering-led technical SEO audit with Injaazh. Fix crawl traps, Next.js/React SSR rendering issues, Core Web Vitals bottlenecks, and JSON-LD schema with a prioritized dev backlog.";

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
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/seo.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Technical SEO Audits and Core Web Vitals Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/seo.jpg"],
  },
};

export default function TechnicalAuditsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
