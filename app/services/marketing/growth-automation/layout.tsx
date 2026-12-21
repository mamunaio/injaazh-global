import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
  description:
    "Lead routing, CRM integration and automated email follow-up so every enquiry is captured and answered quickly.",
  alternates: {
    canonical: "https://injaazh.com/services/marketing/growth-automation",
  },
  openGraph: {
    title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
    description:
      "Lead routing, CRM integration and automated email follow-up so every enquiry is captured and answered quickly.",
    url: "https://injaazh.com/services/marketing/growth-automation",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Automation & CRM Sequences | Algorithmic Lead Nurturing — Injaazh",
    description:
      "Lead routing, CRM integration and automated email follow-up so every enquiry is captured and answered quickly.",
  },
};

export default function SubServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
