import type { Metadata } from "next";

const title = "Editorial Writing, Technical Guides & Thought Leadership | Injaazh";
const description =
  "SME-interviewed executive op-eds, technical SEO playbooks, proof-driven customer case studies, and industry reports written by senior human editors.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/services/content/editorial-writing",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/services/content/editorial-writing",
    siteName: "Injaazh",
    type: "website",
    images: [
      {
        url: "https://injaazh.com/assets/services/content.jpg",
        width: 1200,
        height: 675,
        alt: "Injaazh Editorial Writing and Thought Leadership Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://injaazh.com/assets/services/content.jpg"],
  },
};

export default function EditorialWritingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
