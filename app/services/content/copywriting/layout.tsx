import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
  description:
    "High-converting sales copy, value propositions, and landing page messaging engineered with direct-response psychology to trigger decisive user action.",
  alternates: {
    canonical: "https://injaazh.com/services/content/copywriting",
  },
  openGraph: {
    title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
    description:
      "High-converting sales copy, value propositions, and landing page messaging engineered with direct-response psychology to trigger decisive user action.",
    url: "https://injaazh.com/services/content/copywriting",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
    description:
      "High-converting sales copy, value propositions, and landing page messaging engineered with direct-response psychology to trigger decisive user action.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
