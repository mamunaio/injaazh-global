import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
  description:
    "An expert review of your website or app's usability, accessibility and key user journeys, with a prioritised list of fixes.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/ux-audits",
  },
  openGraph: {
    title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
    description:
      "An expert review of your website or app's usability, accessibility and key user journeys, with a prioritised list of fixes.",
    url: "https://injaazh.com/services/strategy/ux-audits",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
    description:
      "An expert review of your website or app's usability, accessibility and key user journeys, with a prioritised list of fixes.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
