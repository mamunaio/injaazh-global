import { Metadata } from "next";
import TeamClient from "@/components/TeamClient";
import { teamMembers } from "@/lib/teamData";

export const metadata: Metadata = {
  title: "Our Team | Injaazh",
  description:
    "Meet the people who plan, design, build, and support digital projects at Injaazh.",
  keywords: [
    "Injaazh Team",
    "Digital Architects",
    "Web Engineers",
    "Growth Strategists",
    "Executive Leadership",
  ],
  alternates: {
    canonical: "https://injaazh.com/team",
  },
  openGraph: {
    title: "Our Team | Injaazh",
    description:
      "Meet the people who plan, design, build, and support digital projects at Injaazh.",
    url: "https://injaazh.com/team",
    type: "website",
  },
};

export default function TeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://injaazh.com/team/#webpage",
        name: "Injaazh Team",
        description:
          "Meet the people who plan, design, build, and support digital projects at Injaazh.",
        url: "https://injaazh.com/team",
        isPartOf: {
          "@id": "https://injaazh.com/#website",
        },
        mainEntity: {
          "@type": "Organization",
          name: "Injaazh",
          url: "https://injaazh.com",
          logo: "https://injaazh.com/assets/logo.webp",
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://injaazh.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Team",
              item: "https://injaazh.com/team",
            },
          ],
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://injaazh.com/team/#roster",
        name: "Injaazh Core Team",
        numberOfItems: teamMembers.length,
        itemListElement: teamMembers.map((member, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Person",
            name: member.name,
            jobTitle: member.role,
            url: `https://injaazh.com/team/${member.slug}`,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <TeamClient />
    </>
  );
}
