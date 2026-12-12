import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motion Graphics & UI Animation | Injaazh",
  description:
    "Purposeful UI micro-interactions, lightweight Rive & Lottie assets, logo motion systems, and clear product explainer videos engineered for 60fps performance and WCAG reduced-motion accessibility.",
  alternates: {
    canonical: "https://injaazh.com/services/ui-ux-design/motion-graphics",
  },
  openGraph: {
    title: "Motion Graphics & UI Animation | Injaazh",
    description:
      "UI micro-interactions, Rive & Lottie vector animations, and clear software explainer reels built for 60fps web performance.",
    url: "https://injaazh.com/services/ui-ux-design/motion-graphics",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/ui-ux-design.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Motion Graphics and UI Animation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Motion Graphics & UI Animation | Injaazh",
    description:
      "UI micro-interactions, Rive & Lottie vector animations, and clear software explainer reels built for 60fps web performance.",
    images: ["https://injaazh.com/assets/services/ui-ux-design.jpg"],
  },
};

export default function MotionGraphicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
