import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, FileText, Gauge, Languages, MapPinned, ShieldCheck, BellRing } from "lucide-react";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { getAllInsights } from "@/lib/insightsData";

const pageUrl = "https://injaazh.com/industries/moving-companies";
const title = "Website Design & SEO for Moving Companies | INJAAZH";
const description =
  "Websites and SEO for moving and vehicle transport companies in Canada, the UK and the US: quote forms people finish, city pages that rank, and fast mobile sites. See our moving-industry work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "INJAAZH",
    type: "website",
    images: [{ url: "https://injaazh.com/assets/aka-moving.png", alt: "AKA Moving website designed and built by INJAAZH" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://injaazh.com/assets/aka-moving.png"] },
};

const problems = [
  {
    title: "Quote forms people abandon",
    desc: "One long form asking for every room, date and address at once. Visitors who were ready to book leave halfway through.",
  },
  {
    title: "Slow on a phone",
    desc: "Most people look for movers on their phone. Heavy page builders and large images make the site slow exactly when it matters.",
  },
  {
    title: "No page for each city you serve",
    desc: "One generic services page cannot rank in every city. Customers searching \"movers in Toronto\" find a competitor that has a Toronto page.",
  },
  {
    title: "Trust signals hidden",
    desc: "Insurance, licences, reviews and real photos of your team decide who gets the call. On many moving sites they are buried or missing.",
  },
];

const features = [
  {
    icon: FileText,
    title: "Multi-step quote funnels",
    desc: "Moving date, addresses and inventory asked in short steps, with address autocomplete, so more visitors finish the request.",
    color: "#6324FC",
  },
  {
    icon: MapPinned,
    title: "City & service-area pages",
    desc: "A real page for each city or route you serve, with local details and MovingCompany schema so search engines understand where you work.",
    color: "#00E5FF",
  },
  {
    icon: Gauge,
    title: "Fast mobile sites",
    desc: "Custom-built themes without page-builder bloat, compressed images and caching, tested against Core Web Vitals.",
    color: "#00FFA3",
  },
  {
    icon: ShieldCheck,
    title: "Trust up front",
    desc: "Reviews, insurance, licences and your own crew photos placed where customers decide, not hidden in the footer.",
    color: "#FF6B00",
  },
  {
    icon: BellRing,
    title: "Instant lead alerts",
    desc: "New quote requests sent straight to your sales team by email or WhatsApp, so you call back before a competitor does.",
    color: "#FF2D55",
  },
  {
    icon: Languages,
    title: "Bilingual when you need it",
    desc: "English and French sites for Quebec and other bilingual markets, with each language set up correctly for search.",
    color: "#A855F7",
  },
];

const projects = [
  {
    slug: "aka-moving",
    name: "AKA Moving",
    location: "Montreal, Canada",
    img: "/assets/aka-moving.png",
    work: "Custom WordPress website built from scratch: residential, commercial and storage service pages, a multi-step quote form, service-area pages and an English/French version.",
  },
  {
    slug: "deliver-my-motor",
    name: "Deliver My Motor",
    location: "United Kingdom",
    img: "/assets/deliver-my-motor.png",
    work: "UI/UX design and full-stack Laravel platform for vehicle transport: an instant quote engine for UK routes and a portal where transport drivers find jobs.",
  },
  {
    slug: "montreal-moving",
    name: "Montreal Moving",
    location: "Montreal, Canada",
    img: "/assets/montreal-moving-featured.png",
    work: "Moving company website focused on local search and turning visitors into quote requests.",
  },
  {
    slug: "across-canada-movers",
    name: "Across Canada Movers",
    location: "Canada (nationwide)",
    img: "/assets/across-canada-movers-featured.png",
    work: "Website for long-distance moves across Canada, with a booking flow for nationwide relocation requests.",
  },
];

const steps = [
  {
    step: "01",
    title: "Research & plan",
    desc: "We study your services, the cities you cover and the competitors who rank there, then plan the pages and the quote flow.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Clickable designs in Figma for desktop and mobile, built around getting a quote request. You approve before we build.",
  },
  {
    step: "03",
    title: "Build & connect",
    desc: "We build the site, connect the quote form to your email or CRM and set up instant lead alerts.",
  },
  {
    step: "04",
    title: "Launch & SEO",
    desc: "Speed checks, schema, sitemaps and redirects from your old site, then city pages and content to grow search traffic.",
  },
];

const faqs = [
  {
    q: "How much does a website for a moving company cost?",
    a: "It depends on the number of pages, cities and features such as an online quote calculator or a booking system. After a short call we send a fixed quote for the agreed scope, so you know the cost before work starts.",
  },
  {
    q: "How long does it take to build?",
    a: "A complete moving company website with a quote funnel and service-area pages has typically taken us around 6 to 8 weeks from research to launch. Smaller redesigns can be faster.",
  },
  {
    q: "Do you work with moving companies outside Canada and the UK?",
    a: "Yes. Our moving-industry projects so far are in Canada and the UK, and we work remotely with companies in the US, Australia and other countries in the same way.",
  },
  {
    q: "Will redesigning my website hurt my Google rankings?",
    a: "Not if the move is handled carefully. We map your existing pages, keep or redirect every URL that has traffic or links, and check search performance after launch.",
  },
  {
    q: "Do you guarantee first place on Google?",
    a: "No one can honestly guarantee a ranking. We build the pages, speed and structure that search engines reward, track your positions and quote requests, and report progress every month.",
  },
  {
    q: "Can you improve my current website instead of rebuilding it?",
    a: "Yes. We can start with a review of your current site's speed, quote form and local search setup, and fix the biggest problems first.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Website Design & SEO for Moving Companies",
      serviceType: "Web design and search engine optimization",
      description,
      url: pageUrl,
      provider: { "@id": "https://injaazh.com/#organization" },
      areaServed: [
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Australia" },
      ],
      audience: { "@type": "BusinessAudience", name: "Moving and vehicle transport companies" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://injaazh.com" },
        { "@type": "ListItem", position: 2, name: "Moving Companies", item: pageUrl },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

const cardClass =
  "h-full min-w-0 rounded-3xl border border-black/10 bg-white p-6 text-neutral-900 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90 dark:text-white";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="h-[1px] w-12 bg-[#6324FC]" />
      <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.3em] text-[#5220C6] dark:text-[#A78BFA]">
        {children}
      </span>
    </div>
  );
}

const guides = getAllInsights().filter((a) => a.category === "Moving Industry");

export default function MovingCompaniesPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <WebDevDetailHero
        division="INDUSTRY // MOVING & TRANSPORT"
        title="Websites & SEO for"
        accentTitle="Moving Companies."
        action="GET A FREE WEBSITE REVIEW"
        actionHref="/contact?type=review"
        image="/assets/aka-moving.png"
        imageAlt="AKA Moving website, designed and built by INJAAZH"
      >
        We design, build and optimise websites for moving and vehicle transport companies in Canada, the UK and beyond:
        quote forms people finish, city pages that rank, and sites that load fast on a phone.
      </WebDevDetailHero>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Problems */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>Why moving websites lose bookings</Eyebrow>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              Customers are ready to book. <span className="italic text-[#5220C6] dark:text-[#A78BFA]">Your site gets in the way.</span>
            </h2>
            <p className="max-w-md border-l-2 border-[#6324FC]/40 pl-6 font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">
              People looking for movers compare two or three companies and request quotes the same day. Small problems on your
              website send them to the next result.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {problems.map((p) => (
              <CardSpotlight key={p.title} elevation="subtle" className={cardClass}>
                <h3 className="mb-3 font-heading text-xl">{p.title}</h3>
                <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{p.desc}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* What we build */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>What we build for movers</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Built to turn searches into <span className="italic text-[#5220C6] dark:text-[#A78BFA]">quote requests.</span>
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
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

        {/* Work */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>Our moving-industry work</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Moving companies we have <span className="italic text-[#5220C6] dark:text-[#A78BFA]">built for.</span>
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group block overflow-hidden rounded-3xl normal-case font-sans border border-black/10 bg-white shadow-sm transition-[border-color,box-shadow] hover:border-[#6324FC]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:border-white/10 dark:bg-[#0D0D14]/90"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  <Image
                    src={p.img}
                    alt={`${p.name} website by INJAAZH`}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <h3 className="font-heading text-2xl">{p.name}</h3>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-[#6324FC] transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 dark:text-[#A78BFA]" />
                  </div>
                  <p className="mb-4 font-mono text-[12px] uppercase tracking-widest text-neutral-500 dark:text-white/50">{p.location}</p>
                  <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{p.work}</p>
                  <p className="mt-5 font-heading text-sm uppercase tracking-[0.15em] text-[#5220C6] dark:text-[#A78BFA]">View project</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>How we work</Eyebrow>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              From first call to <span className="italic text-[#5220C6] dark:text-[#A78BFA]">launch.</span>
            </h2>
            <p className="flex max-w-md items-center gap-3 font-sans text-lg font-light text-neutral-600 dark:text-white/70">
              <Clock aria-hidden="true" className="size-5 shrink-0 text-[#6324FC]" />
              A full moving website has typically taken us 6 to 8 weeks.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.step}>
                <CardSpotlight elevation="subtle" className={cardClass}>
                  <div aria-hidden="true" className="mb-6 font-heading text-5xl text-[#6324FC]/25 dark:text-[#A78BFA]/30">{s.step}</div>
                  <h3 className="mb-3 font-heading text-xl">{s.title}</h3>
                  <p className="font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{s.desc}</p>
                </CardSpotlight>
              </li>
            ))}
          </ol>
        </section>

        {/* Checklist */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>Is this for you?</Eyebrow>
              <h2 className="font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
                We are a good fit <span className="italic text-[#5220C6] dark:text-[#A78BFA]">if you are…</span>
              </h2>
            </div>
            <ul className="grid gap-4">
              {[
                "A local, long-distance or international moving company",
                "A vehicle transport, haulage or car delivery business",
                "Getting website visitors but too few quote requests",
                "Serving several cities without a page for each one",
                "Relying on a slow template or page-builder website",
                "Planning to expand into new cities or provinces",
              ].map((item) => (
                <li key={item} className="flex items-start gap-4 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#0D0D14]/90">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#00A36C] dark:text-[#00FFA3]" />
                  <span className="font-sans text-base text-neutral-700 dark:text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        {/* Guides */}
        {guides.length > 0 && (
          <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
            <Eyebrow>Guides for movers</Eyebrow>
            <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              Free guides for <span className="italic text-[#5220C6] dark:text-[#A78BFA]">moving companies.</span>
            </h2>
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/insights/${g.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 normal-case font-sans shadow-sm transition-[border-color,box-shadow] hover:border-[#6324FC]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] sm:p-8 dark:border-white/10 dark:bg-[#0D0D14]/90"
                  >
                    <p className="mb-4 font-mono text-[12px] uppercase tracking-widest text-neutral-500 dark:text-white/50">{g.readTime}</p>
                    <h3 className="mb-3 font-heading text-xl leading-snug">{g.title}</h3>
                    <p className="flex-1 font-sans text-base leading-relaxed text-neutral-600 dark:text-white/65">{g.cardExcerpt}</p>
                    <p className="mt-5 flex items-center gap-2 font-heading text-sm uppercase tracking-[0.15em] text-[#5220C6] dark:text-[#A78BFA]">
                      Read the guide
                      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <ServiceFaq idPrefix="moving-faq" title="Moving company" accent="FAQ." items={faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className="mb-8 font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Get more quote requests <span className="italic text-[#5220C6] dark:text-[#A78BFA]">from your website.</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">
            Send us your website and the cities you serve. We will review your speed, quote form and local search setup and tell
            you what to fix first, free of charge.
          </p>
          <ServiceAuditCta href="/contact?type=review">Request a free website review</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
