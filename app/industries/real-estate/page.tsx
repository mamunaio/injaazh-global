import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, MapPinned, HousePlus, CalendarDays, House, ListFilter, ContactRound } from "lucide-react";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const pageUrl = "https://injaazh.com/industries/real-estate";
const title = "Real Estate Website Design & SEO for Agents | INJAAZH";
const description =
  "Web design and local SEO for real estate agents and brokers. Help buyers request showings and sellers reach your team for a home valuation.";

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
  },
  twitter: { card: "summary", title, description },
};

const problems = [
  {
    title: "Is it still available?",
    desc: "A buyer likes a home, but the listing has no status or update date.",
  },
  {
    title: "What’s nearby?",
    desc: "Buyers have to leave your site to look up transit stops, parks, and local shops.",
  },
  {
    title: "Can I tour this home?",
    desc: "A blank contact form makes buyers copy the address and start over.",
  },
  {
    title: "Who will call me?",
    desc: "A seller can’t tell which agent covers their neighborhood or how to reach them.",
  },
];

const features = [
  {
    icon: House,
    title: "Property listings",
    desc: "Keep photos, price, floor plans, and listing status together so buyers can compare homes on their phones.",
    color: "#00A3FF",
  },
  {
    icon: MapPinned,
    title: "Neighborhood pages",
    desc: "Help buyers find you in local searches with guides to parks, transit, and nearby amenities.",
    color: "#00FFA3",
  },
  {
    icon: ListFilter,
    title: "IDX options",
    desc: "We’ll check your provider’s tools and MLS permissions before quoting live listing search.",
    color: "#6324FC",
  },
  {
    icon: CalendarDays,
    title: "Showing requests",
    desc: "Carry the property address into the form so buyers can request a tour without retyping it.",
    color: "#A855F7",
  },
  {
    icon: ContactRound,
    title: "Agent profiles",
    desc: "Introduce each agent, the areas they cover, and a direct way to call or email them.",
    color: "#00E5FF",
  },
  {
    icon: HousePlus,
    title: "Home valuations",
    desc: "Let sellers share their property address and choose how an agent should follow up.",
    color: "#FF6B00",
  },
];

const projects = [
  {
    "slug": "str-assistance",
    "name": "STR Assistance",
    "location": "Client website · Short-term rentals",
    "img": "/assets/str-assistance-featured.png",
    "work": "See how rental hosts explore support services and schedule a consultation."
  },
  {
    "slug": "aka-moving",
    "name": "AKA Moving",
    "location": "Client website · Moving services",
    "img": "/assets/aka-moving.png",
    "work": "See how customers choose between a home and an office move before requesting an estimate."
  },
  {
    "slug": "montreal-moving",
    "name": "Montreal Moving",
    "location": "Client website · Local moving",
    "img": "/assets/montreal-moving-featured.png",
    "work": "See how residents describe their move and request quotes from local movers."
  }
];

const steps = [
  {
    step: "01",
    title: "Plan",
    desc: "We identify your markets, listing sources, and who handles each inquiry.",
  },
  {
    step: "02",
    title: "Design",
    desc: "We show you how a buyer can go from a neighborhood guide to a showing request.",
  },
  {
    step: "03",
    title: "Build",
    desc: "We build the property pages, agent profiles, and forms in your proposal.",
  },
  {
    step: "04",
    title: "Test and launch",
    desc: "We test mobile browsing and check that buyer and seller requests reach the right agents.",
  },
];

const faqs = [
  {
    q: "Can my site display IDX or MLS listings?",
    a: "That depends on your MLS permissions and IDX provider. Share your provider’s name so we can check what’s supported before quoting the work.",
  },
  {
    q: "Can you redesign my existing real estate site?",
    a: "Yes. We’ll review your current listings, pages, and inquiry forms with you and decide what to keep.",
  },
  {
    q: "Can you create neighborhood pages?",
    a: "Yes. We can turn your local knowledge and photos into guides that link to relevant properties and agents.",
  },
  {
    q: "Can inquiries go to my CRM?",
    a: "Tell us which CRM and plan you use. We’ll check available connections before confirming how leads can reach your team.",
  },
  {
    q: "How much does a real estate website cost?",
    a: "Pricing depends on the number of agents, neighborhood pages, and listing tools. Send us your site and priorities for an estimate.",
  },
  {
    q: "How long does a launch take?",
    a: "We’ll propose a schedule after reviewing your content and listing access. Provider approvals can affect when live search goes online.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Real Estate Website Design & SEO for Agents",
      serviceType: "Web design and search engine optimization",
      description,
      url: pageUrl,
      provider: { "@id": "https://injaazh.com/#organization" },
      areaServed: { "@type": "Country", name: "United States" },
      audience: { "@type": "BusinessAudience", name: "Real estate agents and brokers" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://injaazh.com" },
        { "@type": "ListItem", position: 2, name: "Real Estate Agents", item: pageUrl },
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

export default function RealEstatePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <WebDevDetailHero
        division="INDUSTRY // REAL ESTATE"
        title="Websites & SEO for"
        accentTitle="Real Estate Agents."
        action="GET A FREE WEBSITE REVIEW"
        actionHref={"/contact?type=review&industry=real-estate"}
        visual={
          <svg viewBox="0 0 640 400" className="size-full" role="img" aria-label="Concept demo of a Charlotte home listing with a showing request">
            <rect width="640" height="400" fill="#eeeafa"/>
            <rect width="255" height="238" fill="#5432bf"/>
            <g fontFamily="Arial,sans-serif">
              <text x="29" y="47" fontSize="16" letterSpacing="2" fill="white">CONCEPT DEMO</text>
              <text x="27" y="107" fontSize="37" fontWeight="bold" fill="white">Home</text>
              <text x="27" y="147" fontSize="37" fontWeight="bold" fill="white">for sale</text>
              <path d="M26 344H222" stroke="#c9baff" strokeWidth="6" strokeLinecap="round"/>
              <path d="M43 259L107 193L172 259V341H43Z" fill="white"/>
              <path d="M171 260L107 193H155L217 260Z" fill="#9c82ee"/>
              <path d="M171 260H209V341H171Z" fill="#d4c9ff"/>
              <path d="M32 269L107 190L181 269" fill="none" stroke="#372168" strokeWidth="10" strokeLinejoin="round"/>
              <path d="M91 341V288H124V341M57 287H78V316H57ZM136 287H157V316H136Z" fill="#5432bf"/>
              <circle cx="107" cy="251" r="13" fill="#c9baff"/>
              <rect x="247" y="22" width="368" height="356" rx="21" fill="white"/>
              <g transform="translate(272 68)" fill="#211938">
                <text fontSize="26" fontWeight="bold">$425,000</text>
                <text y="42" fontSize="18">Charlotte, NC · 28205</text>
                {["3 beds", "2 baths", "1,820 ft²"].map((v,i)=>(<g key={v} transform={`translate(${i*108} 55)`}><rect width="100" height="38" rx="9" fill={i?"#f3f2f8":"#5931cc"}/><text x="50" y="25" fontSize="17" textAnchor="middle" fill={i?"#322455":"white"}>{v}</text></g>))}
                <text y="128" fontSize="18">Preferred tour time</text>
                <rect y="140" width="316" height="40" rx="8" fill="#f3f2f8"/>
                <text x="14" y="166" fontSize="18">Saturday, 10:00 AM</text>
                <text y="211" fontSize="18" fill="#5633ba">Agent confirms availability</text>
                <rect y="234" width="316" height="48" rx="24" fill="#24173e"/>
                <text x="158" y="264" textAnchor="middle" fontSize="18" fill="white">Request a showing →</text>
              </g>
            </g>
          </svg>
        }
      >
        Help buyers explore neighborhoods, compare homes, and request a showing. Give sellers a clear way to ask your team for a home valuation.
      </WebDevDetailHero>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Problems */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>Common website problems</Eyebrow>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              Can buyers <span className="italic text-[#5220C6] dark:text-[#A78BFA]">take the next step?</span>
            </h2>
            <p className="max-w-md border-l-2 border-[#6324FC]/40 pl-6 font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">
              A buyer opens a listing on their phone and wants to see the home this weekend.
              Can they request a tour without leaving the listing?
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
          <Eyebrow>What we build for real estate agents</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            From property search to <span className="italic text-[#5220C6] dark:text-[#A78BFA]">showing requests.</span>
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
          <Eyebrow>Related work</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            Websites for rental support <span className="italic text-[#5220C6] dark:text-[#A78BFA]">and moving services.</span>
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
              We’ll confirm the timeline after reviewing your listings, photos, and inquiry forms.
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
                We are a good fit <span className="italic text-[#5220C6] dark:text-[#A78BFA]">if you…</span>
              </h2>
            </div>
            <ul className="grid gap-4">
              {[
                "Work as an independent agent.",
                "Run a local brokerage.",
                "Want to reach local buyers and sellers.",
                "Need a better mobile listing experience.",
                "Want more showing and valuation requests.",
                "Want to improve your existing real estate site.",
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
          <ServiceFaq idPrefix="real-estate-faq" title="Real Estate Agents" accent="FAQ." items={faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className="mb-8 font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            How easy is it to request <span className="italic text-[#5220C6] dark:text-[#A78BFA]">a showing?</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">
            Paste your URL in “Website to review.”
            We’ll check how easily mobile visitors can find a property, reach an agent, and request a showing.
          </p>
          <ServiceAuditCta href={"/contact?type=review&industry=real-estate"}>Request a free website review</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
