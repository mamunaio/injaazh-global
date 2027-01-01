import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, CalendarCheck, Gauge, Languages, Stethoscope, ShieldCheck, FileSearch } from "lucide-react";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const pageUrl = "https://injaazh.com/industries/healthcare";
const title = "Website Design & SEO for Clinics, Home Healthcare & Medical Suppliers | INJAAZH";
const description =
  "Web design and SEO for clinics, home health agencies, and medical suppliers. See three client websites and request a free website review.";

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
    images: [{ url: "https://injaazh.com/assets/salam-medical.png", alt: "Salam Medical website designed and built by INJAAZH" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["https://injaazh.com/assets/salam-medical.png"] },
};

const problems = [
  {
    title: "Patients cannot find the service",
    desc: "A family looking for physical therapy at home may find a list of treatments but no details about home visits or service areas.",
  },
  {
    title: "Booking is hard work",
    desc: "A patient who visits after office hours may have no way to request a callback if the only option is a phone number.",
  },
  {
    title: "Who provides care?",
    desc: "A name alone tells patients little. They may want to check a provider’s specialty, credentials, and location.",
  },
  {
    title: "Hard-to-find product specs",
    desc: "If a product page omits the model number or specifications, a buyer may have to call before asking for a quote.",
  },
];

const features = [
  {
    icon: Stethoscope,
    title: "A page for every service",
    desc: "We organize service pages by type of care and location. Product pages group equipment by brand, use, or model.",
    color: "#00A3FF",
  },
  {
    icon: CalendarCheck,
    title: "Simple appointment requests",
    desc: "Patients can request a visit on their phone using the scheduling process your practice approves.",
    color: "#00FFA3",
  },
  {
    icon: ShieldCheck,
    title: "Doctor & credential profiles",
    desc: "Show each provider’s specialty, qualifications, and location so patients can choose whom to contact.",
    color: "#6324FC",
  },
  {
    icon: Languages,
    title: "Arabic & English (RTL)",
    desc: "Bilingual sites with a correct right-to-left Arabic layout, so forms, icons and menus work properly in both languages.",
    color: "#A855F7",
  },
  {
    icon: FileSearch,
    title: "Catalogs & quote requests",
    desc: "Buyers can search by model, check specifications, and request pricing directly from the product page.",
    color: "#00E5FF",
  },
  {
    icon: Gauge,
    title: "Mobile readability",
    desc: "We check mobile load times, text size, and contrast on service pages and request forms.",
    color: "#FF6B00",
  },
];

const projects = [
  {
    slug: "salam-medical",
    name: "Salam Medical",
    location: "Jeddah, Saudi Arabia",
    img: "/assets/salam-medical.png",
    work: "Families in Jeddah can explore home care in Arabic or English, review doctor profiles, and request a home visit.",
  },
  {
    slug: "the-ultrasound-source",
    name: "The Ultrasound Source",
    location: "South Carolina, United States",
    img: "/assets/tuss.png",
    work: "Clinics can browse by brand or application, check a model’s specifications, and request a quote from the product page.",
  },
  {
    slug: "ultrasound-battery",
    name: "Ultrasound Battery",
    location: "Medical equipment parts",
    img: "/assets/ultrasound-battery-desktop.png",
    work: "Buyers can check which ultrasound machines a replacement battery fits before placing an order.",
  },
];

const steps = [
  {
    step: "01",
    title: "Research & plan",
    desc: "We map how patients find a service or buyers find a product, then plan the steps for each request.",
  },
  {
    step: "02",
    title: "Design",
    desc: "You review desktop and mobile designs in Figma and approve the layouts before development begins.",
  },
  {
    step: "03",
    title: "Build & connect",
    desc: "We connect appointment or quote requests to a system your team approves for the project.",
  },
  {
    step: "04",
    title: "Launch & SEO",
    desc: "Speed checks, medical schema, sitemaps and redirects from your old site, then service content to grow search traffic.",
  },
];

const faqs = [
  {
    q: "How much does a website for a clinic or healthcare provider cost?",
    a: "It depends on the number of services and languages and on features such as online booking or a product catalog. After a short call we send a fixed quote for the agreed scope, so you know the cost before work starts.",
  },
  {
    q: "Can you build the website in Arabic and English?",
    a: "Yes. We have built bilingual Arabic and English healthcare sites with a proper right-to-left layout, and we set each language up correctly for search.",
  },
  {
    q: "Do you handle patient medical records?",
    a: "No. We don’t manage medical records. For a website review, send a public URL and leave out patient information. We’ll discuss scheduling requirements separately.",
  },
  {
    q: "Who writes the medical content?",
    a: "We draft and organize the pages. Your clinical team reviews medical information before publication. We can display the reviewer’s name and credentials.",
  },
  {
    q: "Do you guarantee first place on Google?",
    a: "No. We track rankings and inquiries and report progress each month. For a clinic, we look at appointment requests. For a supplier, we look at quote requests.",
  },
  {
    q: "Do you work with medical equipment suppliers too?",
    a: "Yes. We built an ultrasound catalog for The Ultrasound Source and a replacement parts store for Ultrasound Battery.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Website Design & SEO for Healthcare Providers",
      serviceType: "Web design and search engine optimization",
      description,
      url: pageUrl,
      provider: { "@id": "https://injaazh.com/#organization" },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Canada" },
      ],
      audience: { "@type": "BusinessAudience", name: "Clinics, home healthcare providers and medical equipment suppliers" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://injaazh.com" },
        { "@type": "ListItem", position: 2, name: "Healthcare", item: pageUrl },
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

export default function HealthcarePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <WebDevDetailHero
        division="INDUSTRY // HEALTHCARE & MEDICAL"
        title="Websites & SEO for"
        accentTitle="Healthcare."
        action="GET A FREE WEBSITE REVIEW"
        actionHref={"/contact?type=review&industry=healthcare"}
        image="/assets/salam-medical.png"
        imageAlt="Salam Medical website, designed and built by INJAAZH"
      >
        We build websites for clinics and home health agencies so patients can request visits online.
        For The Ultrasound Source in South Carolina, we built a catalog where buyers can check specs and request quotes.
      </WebDevDetailHero>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Problems */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>Common website problems</Eyebrow>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              Can visitors find <span className="italic text-[#5220C6] dark:text-[#A78BFA]">what they need?</span>
            </h2>
            <p className="max-w-md border-l-2 border-[#6324FC]/40 pl-6 font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">
              A daughter arranging home care wants to know if you serve her parent’s ZIP code.
              A clinic buying a new ultrasound machine needs specs and pricing.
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
          <Eyebrow>What we build for healthcare</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Simpler appointment and <span className="italic text-[#5220C6] dark:text-[#A78BFA]">quote requests.</span>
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
          <Eyebrow>Our healthcare work</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Healthcare clients we have <span className="italic text-[#5220C6] dark:text-[#A78BFA]">built for.</span>
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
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
              A full healthcare website has typically taken us 6 to 10 weeks.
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
                "A clinic, hospital, or medical center",
                "A home health or physical therapy provider",
                "A medical equipment or parts supplier selling online",
                "Getting too few appointment or quote requests",
                "Serving patients in Arabic and English",
                "Relying on a slow template or page-builder website",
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
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <ServiceFaq idPrefix="healthcare-faq" title="Healthcare" accent="FAQ." items={faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className="mb-8 font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            How easy is it to request <span className="italic text-[#5220C6] dark:text-[#A78BFA]">a visit or a quote?</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">
            In the “Website to review” field, paste a public URL. Leave out patient information.
            We’ll check speed, SEO, and how to request a visit or quote.
          </p>
          <ServiceAuditCta href={"/contact?type=review&industry=healthcare"}>Request a free website review</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
