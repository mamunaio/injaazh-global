import type { Metadata } from "next";

const title = "Next.js Architecture, Development & Migration | INJAAZH";
const description =
  "Plan, build, and migrate production Next.js applications with INJAAZH. Clean App Router codebases, Server Components, tag-based caching, and safe zero-downtime launches.";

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
    images: [
      {
        url: "https://injaazh.com/assets/services/web-dev.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Next.js Architectures & Web Engineering",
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
