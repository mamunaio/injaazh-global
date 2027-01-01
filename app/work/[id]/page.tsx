import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getAllProjectSlugs, catalogProjects } from "@/lib/projectsData";
import WorkDetailClient from "@/components/WorkDetailClient";
import { caseStudies, ProjectDetails } from "./ProjectDetails";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string | string[] }>;
}

export function generateStaticParams() {
  return getAllProjectSlugs().map(id => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProject((await params).id);
  if (!project) notFound();

  const title = `${project.title} — ${project.category} · ${project.kind} | INJAAZH`;
  const description = caseStudies[project.slug]?.subtitle ?? project.subtitle;
  const url = `https://injaazh.com/work/${project.slug}`;
  const images = [new URL(project.img, url).href];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website", siteName: "INJAAZH" },
    twitter: { title, description, images, card: "summary_large_image" },
  };
}

export default async function ProjectPage({ params, searchParams }: PageProps) {
  const project = getProject((await params).id);
  if (!project) notFound();

  const study = caseStudies[project.slug];
  const detail = study ? { ...project, subtitle: study.subtitle, overview: study.overview } : project;
  const { from } = await searchParams;
  const query = new URLSearchParams(Array.isArray(from) ? from[0] : from);
  const archiveHref = query.size ? `/work?${query}` : "/work";
  const next = catalogProjects[(catalogProjects.indexOf(project) + 1) % catalogProjects.length];
  const url = `https://injaazh.com/work/${project.slug}`;
  const nextHref = `/work/${next.slug}${query.size ? `?from=${encodeURIComponent(query.toString())}` : ""}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        genre: project.kind,
        description: detail.subtitle,
        image: new URL(project.img, url).href,
        url,
        creator: { "@type": "Organization", name: "INJAAZH", url: "https://injaazh.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://injaazh.com" },
          { "@type": "ListItem", position: 2, name: "Work", item: "https://injaazh.com/work" },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <WorkDetailClient key={project.slug} project={detail} overviewHeading={study?.overviewHeading ?? (study ? "Project Overview" : undefined)} nextProject={next} nextHref={nextHref} archiveHref={archiveHref}>
        <ProjectDetails slug={project.slug} />
      </WorkDetailClient>
    </>
  );
}
