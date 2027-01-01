import { Metadata } from "next";
import TeamClient from "@/components/TeamClient";

const title = "Meet Our Web Development & SEO Team | Injaazh";
const description = "Meet the Injaazh team behind website strategy, technical SEO, development, and project management for small and midsize businesses.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://injaazh.com/team",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/team",
    type: "website",
  },
};

export default function TeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Injaazh Team",
    "description": description,
    "url": "https://injaazh.com/team",
    "mainEntity": {
      "@type": "Organization",
      "name": "Injaazh",
      "url": "https://injaazh.com",
      "logo": "https://injaazh.com/assets/logo.webp"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TeamClient />
    </>
  );
}
