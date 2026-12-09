import { Metadata } from "next";
import { notFound } from "next/navigation";
import { teamMembers } from "@/lib/teamData";
import TeamMemberProfile from "@/components/TeamMemberProfile";

const founderSlug = "md-mamun-hossain";
const founderImage = "/assets/mamun-hossain-agency-headshot.webp";
const founderDescription = "Md Mamun Hossain leads technical strategy, web architecture, and technical SEO at Injaazh.";

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const member = teamMembers.find((m) => m.slug === params.slug);

  if (!member) {
    return {
      title: "Team Member Not Found",
    };
  }

  return {
    title: `${member.name} | ${member.role} | Injaazh`,
    description: member.slug === founderSlug ? founderDescription : member.bio,
    alternates: {
      canonical: `https://injaazh.com/team/${member.slug}`,
    },
    openGraph: {
      title: `${member.name} | Injaazh`,
      description: member.slug === founderSlug ? founderDescription : member.bio,
      url: `https://injaazh.com/team/${member.slug}`,
      images: [
        {
          url: `https://injaazh.com${member.slug === founderSlug ? founderImage : member.image}`,
          width: member.slug === founderSlug ? 1100 : 800,
          height: member.slug === founderSlug ? 1100 : 600,
          alt: member.name,
        },
      ],
      type: "profile",
    },
  };
}

export async function generateStaticParams() {
  return teamMembers.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamProfilePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const member = teamMembers.find((m) => m.slug === params.slug);

  if (!member) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    worksFor: {
      "@type": "Organization",
      name: "Injaazh",
      url: "https://injaazh.com",
    },
    url: `https://injaazh.com/team/${member.slug}`,
    image: `https://injaazh.com${member.slug === founderSlug ? founderImage : member.image}`,
    sameAs: [
      member.socials?.linkedin,
      member.socials?.twitter,
      member.socials?.website && !member.socials.website.includes(`/team/${member.slug}`) ? member.socials.website : undefined,
      member.socials?.github,
    ].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TeamMemberProfile
        member={member}
        image={member.slug === founderSlug ? founderImage : member.image}
        bio={member.slug === founderSlug ? "Mamun leads Injaazh’s technical direction and works across digital strategy, web architecture, and technical SEO." : member.bio}
      />
    </>
  );
}
