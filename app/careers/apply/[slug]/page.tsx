import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareersApplyClient from "@/components/CareersApplyClient";
import { careerJobs, getCareerJobBySlug } from "@/lib/careersData";

export async function generateStaticParams() {
  return careerJobs.map((job) => ({
    slug: job.id,
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const job = getCareerJobBySlug(slug);

  if (!job) {
    return {
      title: "Role Not Found | Careers | Injaazh",
    };
  }

  const canonicalUrl = `https://injaazh.com/careers/apply/${job.id}`;

  return {
    title: `Apply: ${job.title} | Careers | Injaazh`,
    description: job.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `Apply: ${job.title} | Injaazh Careers`,
      description: job.summary,
      url: canonicalUrl,
      siteName: "INJAAZH",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Apply: ${job.title} | Injaazh Careers`,
      description: job.summary,
    },
  };
}

export default async function RoleApplyPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const job = getCareerJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const canonicalUrl = `https://injaazh.com/careers/apply/${job.id}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `Apply for ${job.title} | Injaazh`,
        description: job.summary,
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
            {
              "@type": "ListItem",
              position: 3,
              name: "Apply",
              item: "https://injaazh.com/careers/apply",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: job.title,
              item: canonicalUrl,
            },
          ],
        },
      },
      {
        "@type": "JobPosting",
        "@id": `${canonicalUrl}#job`,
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
        url: canonicalUrl,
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
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F5F5F0] dark:bg-[#060608] flex items-center justify-center">
            <div className="w-10 h-10 border-2 border-[#6324FC] border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <CareersApplyClient initialRoleSlug={job.id} />
      </Suspense>
    </>
  );
}
