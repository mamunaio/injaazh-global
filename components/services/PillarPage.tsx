"use client";

import { getProject } from "@/lib/projectsData";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useProjectModal } from "@/components/ProjectModalContext";
import PillarStats from "@/components/services/PillarStats";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServicePillarHero from "@/components/services/ServicePillarHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

/**
 * Shared layout for the main service pages (/services/web-dev, /services/seo, …).
 * Each page passes its own copy; layout, styles and structured data stay the same.
 */

interface Heading {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
}

export interface PillarContent {
  path: string;
  name: string;
  description: string;
  modalLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    accentTitle: string;
    intro: string;
    pills: string[];
    primaryLabel: string;
  };
  services: Heading & {
    items: { name: string; path: string; desc: string; points: string[]; icon: LucideIcon; color: string }[];
  };
  approach: Heading & { items: { title: string; desc: string; icon: LucideIcon; color: string }[] };
  process: Heading & { steps: { title: string; desc: string }[] };
  work: Heading & { items: { name: string; slug: string; img: string; desc: string }[] };
  tools: Heading & { groups: { label: string; items: string[] }[] };
  faqs: { q: string; a: string }[];
  cta: { title: string; accent: string; text: string; action: string };
}

const SITE = "https://injaazh.com";

const cardClass =
  "h-full min-w-0 rounded-3xl border border-black/10 bg-white p-6 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white";
const h2Class = "font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl";
const sectionClass = "border-b border-black/5 py-16 md:py-24 dark:border-white/10";
const linkCardClass =
  "group flex h-full flex-col overflow-hidden rounded-3xl border border-black/10 bg-white font-sans normal-case shadow-sm transition-[border-color,box-shadow] hover:border-[#6324FC]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:border-white/10 dark:bg-[#0D0D14]/90";

function SectionHeading({ eyebrow, title, accent, intro }: Heading) {
  return (
    <>
      <div className="mb-6 flex items-center gap-4">
        <div aria-hidden="true" className="h-px w-12 bg-[#6324FC]" />
        <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.3em] text-[#5220C6] dark:text-[#A78BFA]">
          {eyebrow}
        </span>
      </div>
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className={`max-w-3xl ${h2Class}`}>
          {title} <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{accent}</span>
        </h2>
        {intro && (
          <p className="max-w-md border-l-2 border-[#6324FC]/40 pl-6 font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">
            {intro}
          </p>
        )}
      </div>
    </>
  );
}

export default function PillarPage({ content: c }: { content: PillarContent }) {
  const { openModal } = useProjectModal();
  const url = `${SITE}${c.path}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.name,
        description: c.description,
        url,
        serviceType: c.name,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: ["US", "GB", "CA", "AU"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${c.name} services`,
          itemListElement: c.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${SITE}${s.path}`, description: s.desc },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-background font-sans text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <ServicePillarHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        accentTitle={c.hero.accentTitle}
        pills={c.hero.pills}
        primaryLabel={c.hero.primaryLabel}
        onPrimary={() => openModal(c.modalLabel)}
        secondaryLabel="See our services"
        secondaryHref="#sub-services"
      >
        {c.hero.intro}
      </ServicePillarHero>

      <PillarStats />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Services */}
        <section id="sub-services" className={`scroll-mt-28 ${sectionClass}`}>
          <SectionHeading {...c.services} />
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {c.services.items.map((s) => (
              <li key={s.path}>
                <Link href={s.path} className={`${linkCardClass} p-6 sm:p-8`}>
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div
                      className="flex size-14 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${s.color}15`, border: `1px solid ${s.color}30` }}
                    >
                      <s.icon aria-hidden="true" className="size-7" style={{ color: s.color }} />
                    </div>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-[#6324FC] transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 dark:text-[#A78BFA]" />
                  </div>
                  <h3 className="mb-3 font-heading text-2xl">{s.name}</h3>
                  <p className="mb-6 font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{s.desc}</p>
                  <ul className="mt-auto space-y-2 border-t border-black/5 pt-5 dark:border-white/10">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-white/75">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#6324FC] dark:text-[#A78BFA]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 font-heading text-sm uppercase tracking-[0.15em] text-[#5220C6] dark:text-[#A78BFA]">Learn more</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Approach */}
        <section className={sectionClass}>
          <SectionHeading {...c.approach} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.approach.items.map((a) => (
              <CardSpotlight key={a.title} color={a.color} elevation="subtle" className={cardClass}>
                <div
                  className="mb-8 flex size-14 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${a.color}15`, border: `1px solid ${a.color}30` }}
                >
                  <a.icon aria-hidden="true" className="size-7" style={{ color: a.color }} />
                </div>
                <h3 className="mb-3 font-heading text-xl">{a.title}</h3>
                <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{a.desc}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className={sectionClass}>
          <SectionHeading {...c.process} />
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.process.steps.map((s, i) => (
              <li key={s.title}>
                <CardSpotlight elevation="subtle" className={cardClass}>
                  <div aria-hidden="true" className="mb-6 font-heading text-5xl text-[#6324FC]/25 dark:text-[#A78BFA]/30">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-3 font-heading text-xl">{s.title}</h3>
                  <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{s.desc}</p>
                </CardSpotlight>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section className={sectionClass}>
          <SectionHeading {...c.work} />
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.work.items.map((w) => (
              <li key={w.slug}>
                <Link href={`/work/${w.slug}`} className={linkCardClass}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <Image
                      src={w.img}
                      alt={`${w.name} website by INJAAZH`}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#5220C6] dark:text-[#A78BFA]">{getProject(w.slug)?.kind}</p>
                        <h3 className="font-heading text-xl">{w.name}</h3>
                      </div>
                      <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-[#6324FC] dark:text-[#A78BFA]" />
                    </div>
                    <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{w.desc}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Tools */}
        <section className={sectionClass}>
          <SectionHeading {...c.tools} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.tools.groups.map((g) => (
              <div key={g.label} className={cardClass}>
                <h3 className="mb-5 font-mono text-[12px] font-semibold uppercase tracking-[0.25em] text-[#5220C6] dark:text-[#A78BFA]">{g.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="rounded-full border border-black/10 bg-neutral-50 px-3 py-1.5 text-sm text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-white/75">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className={sectionClass}>
          <ServiceFaq idPrefix={`${c.path.split("/").pop()}-faq`} title={c.name} accent="FAQ." items={c.faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className={`mb-8 ${h2Class}`}>
            {c.cta.title} <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{c.cta.accent}</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">{c.cta.text}</p>
          <ServiceAuditCta onClick={() => openModal(c.modalLabel)}>{c.cta.action}</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
