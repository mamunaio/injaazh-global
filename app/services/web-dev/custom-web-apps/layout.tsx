import type { Metadata } from "next";

const title = "Custom Web App Development | SaaS & Internal Tools | INJAAZH";
const description =
  "Plan and build a custom web app with INJAAZH, from SaaS products and client portals to internal tools and system integrations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/web-dev/custom-web-apps",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/web-dev/custom-web-apps",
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
