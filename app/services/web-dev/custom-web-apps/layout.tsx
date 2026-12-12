import type { Metadata } from "next";

const title = "Custom Web App Development | SaaS, Portals & Internal Tools | INJAAZH";
const description =
  "Full-stack custom web apps, multi-tenant SaaS products, client portals, and internal ops tools built with TypeScript, Next.js, Node.js, PostgreSQL, and Docker.";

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
    images: [
      {
        url: "https://injaazh.com/assets/services/web-dev.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Custom Web Apps & Multi-Tenant SaaS Engineering",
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
