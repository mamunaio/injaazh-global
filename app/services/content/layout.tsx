import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Copywriting, Editorial Writing & Brand Narrative | Injaazh",
  description:
    "Human, interview-backed conversion copywriting, technical editorial guides, and sharp brand positioning frameworks built for B2B, SaaS, and growth brands.",
};

export default function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
