import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
  description:
    "Website, landing page, ad and email copy written for your customers, so visitors understand your offer and know what to do next.",
  alternates: {
    canonical: "https://injaazh.com/services/content/copywriting",
  },
  openGraph: {
    title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
    description:
      "Website, landing page, ad and email copy written for your customers, so visitors understand your offer and know what to do next.",
    url: "https://injaazh.com/services/content/copywriting",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Direct Response Copywriting | High-Converting Sales & Landing Pages — Injaazh",
    description:
      "Website, landing page, ad and email copy written for your customers, so visitors understand your offer and know what to do next.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
