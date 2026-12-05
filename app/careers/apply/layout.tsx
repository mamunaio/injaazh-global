import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply | Careers | Join the Injaazh Global Squad",
  description:
    "Submit your application to join Injaazh Global as a high-impact digital architect, engineer, or strategist.",
  alternates: {
    canonical: "https://injaazh.com/careers/apply",
  },
  openGraph: {
    title: "Apply | Careers | Join the Injaazh Global Squad",
    description:
      "Submit your application to join Injaazh Global as a high-impact digital architect, engineer, or strategist.",
    url: "https://injaazh.com/careers/apply",
    siteName: "INJAAZH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apply | Careers | Join the Injaazh Global Squad",
    description:
      "Submit your application to join Injaazh Global as a high-impact digital architect, engineer, or strategist.",
  },
};

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
