import type { Metadata } from "next";

const title = "Design Systems, Components & Tokens | INJAAZH";
const description = "Plan a design system with INJAAZH, including design tokens, reusable components, accessibility checks, and documentation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/ui-ux-design/design-systems",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/ui-ux-design/design-systems",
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
