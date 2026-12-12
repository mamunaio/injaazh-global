import type { Metadata } from "next";

const title = "Design Systems, Figma Libraries & React Tokens | INJAAZH";
const description =
  "Build a shared UI foundation with INJAAZH: Figma Variables, Auto-Layout component kits, WCAG AA defaults, and optional React/Tailwind + Storybook code packages.";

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
    images: [
      {
        url: "https://injaazh.com/assets/services/ui-ux-design.jpg",
        width: 1200,
        height: 675,
        alt: "INJAAZH Design Systems, Figma Variables & React UI Kits",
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
