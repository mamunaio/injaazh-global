"use client";

import { Wrench, KeyRound, MapPin, ShieldCheck, FileSearch, LineChart, Handshake } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/seo",
  name: "SEO",
  description:
    "Technical SEO, keyword strategy and local SEO for businesses targeting customers in the US, UK, Canada and Australia, with clear monthly reporting.",
  modalLabel: "SEO",
  hero: {
    eyebrow: "SEO",
    title: "Search visibility",
    accentTitle: "that brings customers.",
    intro:
      "We help your business show up when customers search, with technical SEO, keyword strategy, content and local SEO for companies targeting the US, UK, Canada and Australia. We report on rankings, traffic and leads, and never promise a guaranteed position.",
    pills: ["Technical SEO audits", "Keyword strategy", "Local SEO", "Schema markup", "Core Web Vitals", "Monthly reporting"],
    primaryLabel: "Get a free SEO review",
  },
  services: {
    eyebrow: "What we do",
    title: "Three parts of",
    accent: "good SEO.",
    intro: "Most sites need all three, but we start wherever the biggest problem is.",
    items: [
      {
        name: "Technical SEO Audits",
        path: "/services/seo/technical-audits",
        desc: "Find and fix the problems that stop search engines from crawling, understanding and ranking your site.",
        points: ["Crawling, indexing and site structure", "Page speed and Core Web Vitals", "Structured data and duplicate content"],
        icon: Wrench,
        color: "#6324FC",
      },
      {
        name: "Keyword Strategy",
        path: "/services/seo/keyword-strategy",
        desc: "Research into what your customers search for, mapped to the pages that should rank for it.",
        points: ["Keyword and search intent research", "Competitor and content gap analysis", "A page-by-page content plan"],
        icon: KeyRound,
        color: "#00E5FF",
      },
      {
        name: "Local SEO",
        path: "/services/seo/local-rankings",
        desc: "Help customers in the cities you serve find you in Google Maps and local results.",
        points: ["Google Business Profile optimisation", "City and service-area pages", "Reviews and local citations"],
        icon: MapPin,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we work",
    title: "SEO without",
    accent: "shortcuts.",
    items: [
      { title: "White-hat only", desc: "We follow Google's guidelines. No bought links, fake reviews or tricks that put your site at risk.", icon: ShieldCheck, color: "#6324FC" },
      { title: "Evidence first", desc: "Every recommendation comes from your data in Search Console, analytics and crawls.", icon: FileSearch, color: "#00E5FF" },
      { title: "Clear reporting", desc: "Monthly reports on rankings, traffic and leads, explained in plain language.", icon: LineChart, color: "#FF2D55" },
      { title: "Honest timelines", desc: "SEO takes months. We tell you what to expect and never promise a guaranteed position.", icon: Handshake, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "Our process",
    title: "From audit",
    accent: "to growth.",
    steps: [
      { title: "Audit", desc: "We review your site's technical health, content and current rankings." },
      { title: "Strategy", desc: "We agree target keywords, priority pages and a plan with you." },
      { title: "Fix and create", desc: "We fix technical issues, improve key pages and add new content where needed." },
      { title: "Measure and improve", desc: "We track results monthly and adjust the plan based on what works." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Sites built with",
    accent: "SEO in mind.",
    items: [
      { name: "AKA Moving", slug: "aka-moving", img: "/assets/aka-moving.png", desc: "A bilingual moving company website with local SEO and structured data." },
      { name: "The Ultrasound Source", slug: "the-ultrasound-source", img: "/assets/tuss.png", desc: "SEO for a medical equipment supplier, where accuracy and trust matter." },
      { name: "Exhaust Clean", slug: "exhaust-clean", img: "/assets/exhaust-clean.png", desc: "An automotive service design demo with vehicle categories and a contact form." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    groups: [
      { label: "Search data", items: ["Google Search Console", "Google Analytics 4", "Bing Webmaster Tools"] },
      { label: "Research & audits", items: ["Ahrefs", "Semrush", "Screaming Frog", "PageSpeed Insights"] },
      { label: "Local SEO", items: ["Google Business Profile", "BrightLocal", "Schema.org markup"] },
    ],
  },
  faqs: [
    { q: "How long does SEO take to work?", a: "Technical fixes can help within weeks, but most sites see steady growth over 3 to 12 months, depending on competition and how much needs to change." },
    { q: "Can you guarantee a #1 ranking?", a: "No. Nobody can honestly guarantee rankings, because Google decides them. We focus on the work that improves your chances and report openly on results." },
    { q: "What is the difference between SEO and paid ads?", a: "Ads bring traffic as long as you pay for clicks. SEO takes longer to build, but rankings you earn keep bringing visitors without a cost per click. Many businesses use both." },
    { q: "Do you write content as part of SEO?", a: "Yes. We can improve existing pages and write new articles and service pages, or work with your writers." },
    { q: "What do you report on?", a: "Rankings for target keywords, organic traffic, leads from search and the work done that month, with notes on what comes next." },
    { q: "Do you work with businesses outside the US?", a: "Yes. We work with businesses targeting customers in the US, UK, Canada, Australia and other English-speaking markets." },
  ],
  cta: {
    title: "Find out what is holding",
    accent: "your rankings back.",
    text: "Share your website and the customers you want to reach. We will review your SEO and tell you where to start.",
    action: "Get a free SEO review",
  },
};

export default function SeoClient() {
  return <PillarPage content={content} />;
}
