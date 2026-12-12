import type { Metadata } from "next";

const title = "Headless Commerce & Shopify Plus Storefronts | INJAAZH";
const description =
  "Decoupled Next.js and Shopify Hydrogen storefronts built for fast mobile browsing, instant faceted search, multi-currency retail, and zero-downtime migrations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/web-dev/headless-commerce",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/web-dev/headless-commerce",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/services/web-dev.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Headless Commerce & Shopify Plus Storefronts",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/web-dev.jpg"],
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
