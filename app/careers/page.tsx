import CareersClient from "@/components/CareersClient";
import { careerJobs } from "@/lib/careersData";

export default function CareersPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://injaazh.com/careers/#webpage",
        url: "https://injaazh.com/careers",
        name: "Careers | Join the Injaazh Global Squad",
        description:
          "Join a global squad of elite digital architects, Next.js engineers, technical SEO strategists, and performance marketers.",
        isPartOf: {
          "@id": "https://injaazh.com/#website",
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
              name: "Careers",
              item: "https://injaazh.com/careers",
            },
          ],
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://injaazh.com/careers/#open-roles",
        name: "Open Positions at Injaazh Global",
        numberOfItems: careerJobs.length,
        itemListElement: careerJobs.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "JobPosting",
            title: job.title,
            description: job.desc,
            employmentType: job.employmentTypeSchema,
            jobLocationType: "TELECOMMUTE",
            hiringOrganization: {
              "@type": "Organization",
              name: "Injaazh",
              sameAs: "https://injaazh.com",
              logo: "https://injaazh.com/assets/logo.webp",
            },
            url: `https://injaazh.com/careers/apply/${job.id}`,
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
      <CareersClient />
    </>
  );
}
