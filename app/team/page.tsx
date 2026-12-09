import { Metadata } from "next";
import TeamClient from "@/components/TeamClient";

export const metadata: Metadata = {
  title: "Our Team | Injaazh",
  description: "Meet the people who plan, design, build, and support digital projects at Injaazh.",
  keywords: ["Injaazh Team", "Digital Architects", "Web Engineers", "Growth Strategists", "Executive Leadership"],
  alternates: {
    canonical: "https://injaazh.com/team",
  },
  openGraph: {
    title: "Our Team | Injaazh",
    description: "Meet the people who plan, design, build, and support digital projects at Injaazh.",
    url: "https://injaazh.com/team",
    type: "website",
  },
};

export default function TeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Injaazh Team",
    "description": "Meet the people who plan, design, build, and support digital projects at Injaazh.",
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
