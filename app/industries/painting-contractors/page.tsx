import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, MapPinned, BellRing, ClipboardList, PaintRoller, Images, Phone } from "lucide-react";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const pageUrl = "https://injaazh.com/industries/painting-contractors";
const title = "Website Design & SEO for Painting Contractors | INJAAZH";
const description =
  "Help homeowners check your service area, see past painting jobs, and request an estimate on mobile. Get a free review of your painting website.";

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
    title: "Is my town covered?",
    desc: "A homeowner finds your exterior painting page but can’t tell whether your crew travels to their neighborhood.",
  },
  {
    title: "Do you paint cabinets?",
    desc: "Someone looking for cabinet refinishing has to dig through a general list of interior services.",
  },
  {
    title: "What did the crew do?",
    desc: "A finished room looks great. A before photo and a short caption would show what changed.",
  },
  {
    title: "What happens after I ask?",
    desc: "The form asks for room measurements before explaining whether someone will call or visit.",
  },
];

const features = [
  {
    icon: PaintRoller,
    title: "Service pages",
    desc: "Give interior, exterior, and cabinet painting their own examples so homeowners can find a job like theirs.",
    color: "#00A3FF",
  },
  {
    icon: MapPinned,
    title: "Local search",
    desc: "Show which towns you cover and feature real projects from those areas when you have permission.",
    color: "#00FFA3",
  },
  {
    icon: Images,
    title: "Before-and-after photos",
    desc: "Pair photos of the same space with a short description of the prep work, surfaces, and finish.",
    color: "#6324FC",
  },
  {
    icon: ClipboardList,
    title: "Mobile estimate requests",
    desc: "Start with the job type and ZIP code. Let homeowners add photos if they have them.",
    color: "#A855F7",
  },
  {
    icon: Phone,
    title: "Tap to call",
    desc: "Keep your phone number within reach when someone is comparing services on a phone.",
    color: "#00E5FF",
  },
  {
    icon: BellRing,
    title: "Estimate follow-up",
    desc: "Tell homeowners who will get in touch and whether the next step is a call or a site visit.",
    color: "#FF6B00",
  },
];

const projects = [
  {
    "slug": "carpet-clean-uk",
    "name": "Carpet Clean UK",
    "location": "Template · Home services",
    "img": "/assets/carpet-clean-uk-featured.png",
    "work": "See how a homeowner can check the service area and find the quote request."
  },
  {
    "slug": "aka-moving",
    "name": "AKA Moving",
    "location": "Client website · Moving services",
    "img": "/assets/aka-moving.png",
    "work": "See how customers choose between a home and an office move before requesting an estimate."
  },
  {
    "slug": "cleaning-depot",
    "name": "Cleaning Depot",
    "location": "Template · Industrial cleaning",
    "img": "/assets/cleaning-depot-featured.png",
    "work": "See how a customer can compare cleaning services before booking a job."
  }
];

const steps = [
  {
    step: "01",
    title: "Plan",
    desc: "We map the jobs you want and the towns your crews cover.",
  },
  {
    step: "02",
    title: "Design",
    desc: "We show you how homeowners can go from a project photo to an estimate request.",
  },
  {
    step: "03",
    title: "Build",
    desc: "We connect the form to your team and set up the service pages.",
  },
  {
    step: "04",
    title: "Test and launch",
    desc: "We test calls and form delivery, then check that important links still work after launch.",
  },
];

const faqs = [
  {
    q: "Can you improve my existing site?",
    a: "Yes. We can review the pages customers use most and identify which parts to keep or change.",
  },
  {
    q: "What will the website cost?",
    a: "The scope depends on the service pages, project galleries, locations, and estimate form you need. Share your current site so we can scope the work.",
  },
  {
    q: "Can customers get an instant price?",
    a: "An estimate request collects job details. If you want an online price range, we’ll first need your pricing rules and the exceptions your team handles.",
  },
  {
    q: "Can you use our project photos?",
    a: "Yes. Send photos you have permission to publish, along with a short note about each job.",
  },
  {
    q: "How long will it take?",
    a: "We’ll review your page list, available photos, and form requirements before proposing a timeline.",
  },
  {
    q: "Can you guarantee a top spot on Google?",
    a: "No. We can improve your service pages and help you track calls and estimate requests from search.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Website Design & SEO for Painting Contractors",
      serviceType: "Web design and search engine optimization",
      description,
      url: pageUrl,
      provider: { "@id": "https://injaazh.com/#organization" },
      areaServed: { "@type": "Country", name: "United States" },
      audience: { "@type": "BusinessAudience", name: "Painting contractors" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://injaazh.com" },
        { "@type": "ListItem", position: 2, name: "Painting Contractors", item: pageUrl },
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

export default function PaintingContractorsPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-neutral-900 selection:bg-[#6324FC] selection:text-white dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <WebDevDetailHero
        division="INDUSTRY // PAINTING"
        title="Websites & SEO for"
        accentTitle="Painting Contractors."
        action="GET A FREE WEBSITE REVIEW"
        actionHref={"/contact?type=review&industry=painting-contractors"}
        visual={
          <svg viewBox="0 0 640 400" className="size-full" role="img" aria-label="Concept demo of a painting estimate request with an optional photo step">
            <rect width="640" height="400" fill="#eeeafa"/>
            <path d="M0 0H255V223L245 239L233 226L223 248L208 234L196 250L184 231L170 247L155 237L145 249L136 234L118 249L100 231L87 247L75 236L61 244L49 231L33 247L18 234L0 249Z" fill="#5432bf"/>
            <g fontFamily="Arial,sans-serif">
              <text x="29" y="47" fontSize="16" letterSpacing="2" fill="white">CONCEPT DEMO</text>
              <text x="27" y="107" fontSize="37" fontWeight="bold" fill="white">Interior</text>
              <text x="27" y="147" fontSize="37" fontWeight="bold" fill="white">painting</text>
              <path d="M187 204H211V254L121 274V312" stroke="#413953" strokeWidth="8" fill="none" strokeLinejoin="round"/>
              <rect x="33" y="178" width="157" height="52" rx="12" fill="#c9baff"/>
              <rect x="33" y="178" width="157" height="41" rx="12" fill="#ede6ff"/>
              <rect x="109" y="294" width="24" height="84" rx="10" fill="#372168"/>
              <rect x="247" y="22" width="368" height="356" rx="21" fill="white"/>
              <g transform="translate(272 68)" fill="#211938">
                <text fontSize="26" fontWeight="bold">Request an estimate</text>
                <text y="42" fontSize="18">What needs painting?</text>
                {["Interior", "Exterior", "Cabinets"].map((v,i)=>(<g key={v} transform={`translate(${i*108} 55)`}><rect width="100" height="38" rx="9" fill={i?"#f3f2f8":"#5931cc"}/><text x="50" y="25" fontSize="17" textAnchor="middle" fill={i?"#322455":"white"}>{v}</text></g>))}
                <text y="128" fontSize="18">ZIP code</text>
                <rect y="140" width="316" height="40" rx="8" fill="#f3f2f8"/>
                <text x="14" y="166" fontSize="18">28205</text>
                <text y="211" fontSize="18" fill="#5633ba">+ Add photos (optional)</text>
                <rect y="234" width="316" height="48" rx="24" fill="#24173e"/>
                <text x="158" y="264" textAnchor="middle" fontSize="18" fill="white">Next · Contact details →</text>
              </g>
            </g>
          </svg>
        }
      >
        We build websites that help homeowners see your work, check whether you serve their ZIP code, and request a painting estimate from their phone.
      </WebDevDetailHero>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Problems */}
        <section className="border-b border-black/5 py-16 md:py-24 dark:border-white/10">
          <Eyebrow>Common website problems</Eyebrow>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
              Can homeowners <span className="italic text-[#5220C6] dark:text-[#A78BFA]">request an estimate?</span>
            </h2>
            <p className="max-w-md border-l-2 border-[#6324FC]/40 pl-6 font-sans text-lg font-light leading-relaxed text-neutral-600 dark:text-white/70">
              A homeowner wants to repaint the kitchen cabinets. Do you serve their town?
              Can they send a photo and arrange a call from their phone?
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
          <Eyebrow>What we build for painters</Eyebrow>
          <h2 className="mb-12 max-w-3xl font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            From project photos to <span className="italic text-[#5220C6] dark:text-[#A78BFA]">estimate requests.</span>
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
            Websites for local <span className="italic text-[#5220C6] dark:text-[#A78BFA]">service businesses.</span>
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
              We’ll confirm the timeline after reviewing your pages, photos, and estimate form.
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
                "Paint homes or commercial spaces.",
                "Offer cabinet painting or refinishing.",
                "Work across several towns or neighborhoods.",
                "Have project photos you want customers to see.",
                "Get inquiries from outside your service area.",
                "Want to simplify estimate requests on mobile.",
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
          <ServiceFaq idPrefix="painting-faq" title="Painting Contractors" accent="FAQ." items={faqs} />
        </section>

        {/* CTA */}
        <section className="py-16 text-center md:py-24">
          <h2 className="mb-8 font-heading text-3xl leading-[0.95] tracking-tighter [overflow-wrap:anywhere] sm:text-5xl md:text-6xl">
            How easy is it to request <span className="italic text-[#5220C6] dark:text-[#A78BFA]">an estimate?</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl font-sans text-lg leading-relaxed text-neutral-600 dark:text-white/70">
            Paste your URL in “Website to review.”
            We’ll check your service areas, phone link, and estimate form on mobile.
          </p>
          <ServiceAuditCta href={"/contact?type=review&industry=painting-contractors"}>Request a free website review</ServiceAuditCta>
        </section>
      </div>
    </main>
  );
}
