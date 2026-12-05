import type { Metadata } from "next";

const title = "Brand Identity Design & Visual Guidelines | INJAAZH";
const description = "Develop or refresh a visual identity with INJAAZH, including logos, typography, color palettes, and brand usage guidelines.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/ui-ux-design/brand-identity",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/ui-ux-design/brand-identity",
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
