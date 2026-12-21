import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ArchitectureDiagram from "@/components/services/ArchitectureDiagram";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import ServiceFaq from "@/components/services/ServiceFaq";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

/**
 * Shared layout for sub-service pages (e.g. /services/content/copywriting).
 * Every page passes its own copy; the layout, colours and light/dark
 * styling stay the same across all of them.
 */

interface Heading {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
}

export interface SubServiceContent {
  slug: string;
  name: string;
  description: string;
  parent: { name: string; path: string };
  hero: {
    division: string;
    title: string;
    accentTitle: string;
    action: string;
    intro: ReactNode;
    diagram: { description: string; entry: string; service: string; primary: string; secondary: string };
  };
  features: Heading & { items: { title: string; desc: string; icon: LucideIcon; color: string }[] };
  fit: Heading & { items: string[] };
  process: Heading & { steps: { title: string; desc: string }[] };
  deliverables: Heading & { items: { title: string; desc: string }[] };
  related: { name: string; path: string; desc: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; accent: string; text: string; action: string };
}

const SITE = "https://injaazh.com";

const cardClass =
  "h-full min-w-0 rounded-3xl border border-black/10 bg-white p-6 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white";

const h2Class =
  "font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl";

const sectionClass = "border-b border-black/5 py-16 md:py-24 dark:border-white/10";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div aria-hidden="true" className="h-px w-12 bg-[#6324FC]" />
      <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.3em] text-[#5220C6] dark:text-[#A78BFA]">
        {children}
      </span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, accent, intro }: Heading) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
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

export default function SubServicePage({ content: c }: { content: SubServiceContent }) {
  const url = `${SITE}${c.parent.path}/${c.slug}`;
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
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: c.parent.name, item: `${SITE}${c.parent.path}` },
          { "@type": "ListItem", position: 4, name: c.name, item: url },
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
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <WebDevDetailHero
        division={c.hero.division}
        title={c.hero.title}
        accentTitle={c.hero.accentTitle}
        action={c.hero.action}
        visual={<ArchitectureDiagram {...c.hero.diagram} />}
      >
        {c.hero.intro}
      </WebDevDetailHero>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* What we do */}
        <section className={sectionClass}>
          <SectionHeading {...c.features} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.features.items.map((f) => (
              <CardSpotlight key={f.title} color={f.color} elevation="subtle" className={cardClass}>
                <div
                  className="mb-8 flex size-14 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${f.color}15`, border: `1px solid ${f.color}30` }}
                >
                  <f.icon aria-hidden="true" className="size-7" style={{ color: f.color }} />
                </div>
                <h3 className="mb-3 font-heading text-2xl">{f.title}</h3>
                <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{f.desc}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* Is this for you */}
        <section className={sectionClass}>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>{c.fit.eyebrow}</Eyebrow>
              <h2 className={`mb-6 ${h2Class}`}>
                {c.fit.title} <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{c.fit.accent}</span>
              </h2>
              {c.fit.intro && (
                <p className="max-w-md font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">{c.fit.intro}</p>
              )}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {c.fit.items.map((item) => (
                <li key={item} className="flex items-start gap-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#0D0D14]/90">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#6324FC] dark:text-[#A78BFA]" />
                  <span className="font-sans text-base leading-relaxed text-neutral-700 dark:text-white/75">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className={sectionClass}>
          <SectionHeading {...c.process} />
          <ol className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${c.process.steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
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

        {/* Deliverables */}
        <section className={sectionClass}>
          <SectionHeading {...c.deliverables} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {c.deliverables.items.map((d) => (
              <CardSpotlight key={d.title} elevation="subtle" className={cardClass}>
                <h3 className="mb-3 font-heading text-xl">{d.title}</h3>
                <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{d.desc}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* Related services */}
        <section className={sectionClass}>
          <Eyebrow>Related services</Eyebrow>
          <h2 className={`mb-12 max-w-3xl ${h2Class}`}>
            More from <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{c.parent.name}.</span>
          </h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {c.related.map((r) => (
              <li key={r.path}>
                <Link
                  href={r.path}
                  className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 font-sans normal-case shadow-sm transition-[border-color,box-shadow] hover:border-[#6324FC]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90"
                >
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="font-heading text-xl leading-snug">{r.name}</h3>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-[#6324FC] transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 dark:text-[#A78BFA]" />
                  </div>
                  <p className="flex-1 font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{r.desc}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className={sectionClass}>
          <ServiceFaq idPrefix={`${c.slug}-faq`} title={c.name} accent="FAQ." items={c.faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className={`mb-8 ${h2Class}`}>
            {c.cta.title} <span className="italic text-[#5220C6] dark:text-[#A78BFA]">{c.cta.accent}</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">{c.cta.text}</p>
          <ServiceAuditCta href="/contact">{c.cta.action}</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
