import type { Metadata } from "next";

const title = "Brand Identity Design & Visual Guidelines | INJAAZH";
const description =
  "Develop or refresh your visual identity with INJAAZH: responsive logo suites, web-ready typography, WCAG AA light and dark color tokens, and practical brand guidelines.";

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
    images: [
      {
        url: "https://injaazh.com/assets/services/ui-ux-design.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Brand Identity & Visual Guidelines",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/ui-ux-design.jpg"],
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
