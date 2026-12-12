import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WebDevDetailHero from "@/components/services/WebDevDetailHero";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const path = "/services/b2b-website-development";
const title = "B2B Web Design for U.S. Equipment Suppliers | Injaazh";
const description =
  "Injaazh designs and develops B2B websites for U.S. equipment suppliers, with searchable product catalogs, request-for-quote forms, and technical SEO.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    url: path,
    title,
    description,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

const capabilities = [
  {
    title: "Searchable product catalogs",
    description:
      "Organize equipment by manufacturer, model, and application. Publish model numbers, specifications, and spec sheets on product pages. Add filters that match how buyers narrow down their options.",
  },
  {
    title: "Quote-request forms",
    description:
      "Add a request-for-quote (RFQ) form that carries over the selected model and asks for quantity, intended use, and delivery timing. Route the request to your sales team.",
  },
  {
    title: "Technical SEO",
    description:
      "Give key categories and product models crawlable pages with unique titles and internal links. Plan how search engines handle filter URLs and improve performance on mobile.",
  },
];

export default function B2BWebsiteDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background text-primary">
      <WebDevDetailHero
        backLink={{ href: "/services", label: "Back to Services" }}
        division="Catalogs and quote requests"
        title="B2B web design"
        accentTitle="for U.S. equipment suppliers"
        action="Discuss Your Website Project"
        image="/assets/tuss.png"
        imageAlt="The Ultrasound Source equipment website"
        imageFit="contain"
      >
        Injaazh designs and develops websites for U.S. equipment manufacturers,
        distributors, and dealers. Give buyers a searchable catalog and a clear way
        to request a quote. Our team works remotely from Bangladesh.
      </WebDevDetailHero>

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:py-24 lg:px-12" aria-labelledby="capabilities">
        <h2 id="capabilities" className="mb-8 font-heading text-3xl tracking-tight md:text-5xl">
          Catalogs, quote requests, and SEO
        </h2>
        <p className="mb-8 max-w-3xl leading-relaxed text-secondary">
          If buyers rely on PDF catalogs, call to confirm specifications, or submit
          inquiries without a model number, your website can answer those questions
          and collect the details your sales team needs.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {capabilities.map((capability) => (
            <CardSpotlight
              key={capability.title}
              elevation="subtle"
              className="h-full rounded-3xl border border-black/10 bg-surface p-6 sm:p-8 dark:border-white/10"
            >
              <h3 className="mb-3 font-heading text-2xl">{capability.title}</h3>
              <p className="leading-relaxed text-secondary">{capability.description}</p>
            </CardSpotlight>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-16 md:pb-24 lg:px-12" aria-labelledby="case-study">
        <div className="rounded-3xl border border-black/10 bg-surface p-6 sm:p-10 lg:p-14 dark:border-white/10">
          <p className="mb-3 font-mono text-sm text-secondary">Greer, South Carolina</p>
          <h2 id="case-study" className="mb-4 font-heading text-3xl tracking-tight md:text-5xl">
            The Ultrasound Source
          </h2>
          <p className="mb-6 max-w-2xl leading-relaxed text-secondary">
            For this medical equipment supplier, Injaazh built a catalog that lets
            buyers filter ultrasound equipment by manufacturer and clinical
            specialty, review product specs, and send a quote request with their
            equipment and trade-in details.
          </p>
          <Link
            href="/work/the-ultrasound-source"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#5220C6] underline-offset-4 hover:underline dark:text-[#A78BFA]"
          >
            See how The Ultrasound Source catalog and quote flow work
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] border-t border-black/10 px-6 py-16 md:py-24 lg:px-12 dark:border-white/10" aria-labelledby="process">
        <h2 id="process" className="mb-8 font-heading text-3xl tracking-tight md:text-5xl">
          How we build your equipment website
        </h2>
        <ol className="grid gap-8 md:grid-cols-3">
          <li>
            <h3 className="mb-2 font-heading text-xl">Map your catalog and sales process</h3>
            <p className="leading-relaxed text-secondary">
              We review your product data, the questions buyers ask, and how your sales team handles quotes.
              We agree which filters, specifications, and inquiry fields belong in the first release.
            </p>
          </li>
          <li>
            <h3 className="mb-2 font-heading text-xl">Build around the buyer journey</h3>
            <p className="leading-relaxed text-secondary">
              We design category and product pages, then connect quote requests to the right sales inbox
              or scope a CRM integration if your team needs one.
            </p>
          </li>
          <li>
            <h3 className="mb-2 font-heading text-xl">Prepare for launch</h3>
            <p className="leading-relaxed text-secondary">
              We test catalog search, mobile layouts, and form delivery. For redesigns, we map redirects
              for URLs that change and test inquiry tracking before handover.
            </p>
          </li>
        </ol>
      </section>

      <section className="mx-auto max-w-[1400px] border-t border-black/10 px-6 py-16 md:py-24 lg:px-12 dark:border-white/10" aria-labelledby="questions">
        <div className="max-w-3xl">
          <h2 id="questions" className="mb-8 font-heading text-3xl tracking-tight md:text-5xl">
            Common project questions
          </h2>
          <dl className="space-y-7">
            <div>
              <dt className="mb-2 font-heading text-xl">Can buyers request a quote instead of checking out online?</dt>
              <dd className="leading-relaxed text-secondary">
                Yes. A product-specific form can pass the selected model, quantity, and buyer requirements
                to your team. This fits orders that depend on configuration, availability, or custom pricing.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-heading text-xl">Can you work with our existing catalog?</dt>
              <dd className="leading-relaxed text-secondary">
                We start with a sample of your current product pages, spreadsheet, or catalog export.
                That helps us identify which data can be reused and which fields need cleaning or mapping.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-heading text-xl">What affects the cost and timeline of a redesign?</dt>
              <dd className="leading-relaxed text-secondary">
                Scope depends on catalog size, product data quality, how quotes are routed, and which
                integrations or redirects are needed. Share a catalog sample and your existing URL so
                we can discuss what belongs in the first release.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-heading text-xl">How do you work with U.S. teams remotely?</dt>
              <dd className="leading-relaxed text-secondary">
                Our team works from Bangladesh. We agree on meeting times, review milestones, and how
                your team will give feedback before development begins.
              </dd>
            </div>
          </dl>
          <p className="mb-4 mt-10 leading-relaxed text-secondary">
            Share your current website or a sample of your catalog and tell us how customers request quotes today.
          </p>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#5220C6] underline underline-offset-4 dark:text-[#A78BFA]">
            Discuss Your Website Project
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </section>
    </main>
  );
}
