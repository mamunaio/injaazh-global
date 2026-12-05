import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
  description:
    "Automating full-funnel customer acquisition, lead scoring, and omnichannel CRM nurturing sequences to scale revenue without manual operational overhead.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/growth-automation",
  },
  openGraph: {
    title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
    description:
      "Automating full-funnel customer acquisition, lead scoring, and omnichannel CRM nurturing sequences to scale revenue without manual operational overhead.",
    url: "https://injaazh.com/services/marketing/growth-automation",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
    description:
      "Automating full-funnel customer acquisition, lead scoring, and omnichannel CRM nurturing sequences to scale revenue without manual operational overhead.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
