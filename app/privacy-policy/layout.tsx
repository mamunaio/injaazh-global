import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Architecture Framework & Policy | Injaazh Global",
  description:
    "Review the global data protection standards, GDPR/CCPA compliance architectures, and cryptographic privacy topologies enforced by Injaazh Global.",
  alternates: {
    canonical: "https://injaazh.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Architecture Framework & Policy | Injaazh Global",
    description:
      "Review the global data protection standards, GDPR/CCPA compliance architectures, and cryptographic privacy topologies enforced by Injaazh Global.",
    url: "https://injaazh.com/privacy-policy",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Architecture Framework & Policy | Injaazh Global",
    description:
      "Review the global data protection standards, GDPR/CCPA compliance architectures, and cryptographic privacy topologies enforced by Injaazh Global.",
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
