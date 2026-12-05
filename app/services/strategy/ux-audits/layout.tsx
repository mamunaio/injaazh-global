import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
  description:
    "Deconstructing user interfaces through heuristic analysis, cognitive walkthroughs, and usability diagnostics to eradicate friction and boost conversions.",
  alternates: {
    canonical: "https://injaazh.com/services/strategy/ux-audits",
  },
  openGraph: {
    title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
    description:
      "Deconstructing user interfaces through heuristic analysis, cognitive walkthroughs, and usability diagnostics to eradicate friction and boost conversions.",
    url: "https://injaazh.com/services/strategy/ux-audits",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comprehensive UX Audits | Heuristic Evaluation & Usability Diagnostics — Injaazh",
    description:
      "Deconstructing user interfaces through heuristic analysis, cognitive walkthroughs, and usability diagnostics to eradicate friction and boost conversions.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
