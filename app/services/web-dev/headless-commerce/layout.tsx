import type { Metadata } from "next";

const title = "Headless Commerce Development & Migrations | INJAAZH";
const description =
  "Build or migrate a headless storefront with INJAAZH. Plan Next.js development, platform integrations, checkout, and launch validation.";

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
