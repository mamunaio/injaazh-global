import type { Metadata } from "next";

const title = "Motion Graphics, UI Animation & Explainers | INJAAZH";
const description = "Plan motion graphics, interface animation, and explainers with INJAAZH, including storyboards, delivery formats, and reduced-motion alternatives.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/ui-ux-design/motion-graphics",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/ui-ux-design/motion-graphics",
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
