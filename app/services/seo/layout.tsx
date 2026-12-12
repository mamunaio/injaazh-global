import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical SEO, Keyword Strategy & Local Rankings | Injaazh",
  description:
    "Engineering-led technical SEO audits, buyer-intent keyword architecture, and local Google Map Pack optimization across the US, UK, Canada, and Australia.",
};

export default function SEOLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
