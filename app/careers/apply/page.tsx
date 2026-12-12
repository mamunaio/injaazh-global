import { Suspense } from "react";
import type { Metadata } from "next";
import CareersApplyClient from "@/components/CareersApplyClient";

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

export default function ApplyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://injaazh.com/careers/apply/#webpage",
    url: "https://injaazh.com/careers/apply",
    name: "Apply | Careers | Join the Injaazh Global Squad",
    description:
      "Submit your application to join Injaazh Global as a high-impact digital architect, engineer, or strategist.",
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
      ],
    },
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
        <CareersApplyClient />
      </Suspense>
    </>
  );
}
