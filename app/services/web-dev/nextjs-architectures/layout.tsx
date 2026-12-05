import type { Metadata } from "next";

const title = "Next.js Architecture, Development & Migration | INJAAZH";
const description =
  "Plan and build Next.js applications with INJAAZH. Get support with App Router, rendering, caching, migrations, and deployment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/web-dev/nextjs-architectures",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/web-dev/nextjs-architectures",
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
