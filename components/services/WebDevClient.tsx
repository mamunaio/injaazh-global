"use client";

import { Code2, ShoppingCart, AppWindow, Gauge, ShieldCheck, Search, Wrench } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/web-dev",
  name: "Web Development",
  description:
    "Fast, secure websites, online stores and web apps built with Next.js and WordPress for businesses in the US, UK, Canada and Australia.",
  modalLabel: "Web Dev",
  hero: {
    eyebrow: "Web Development",
    title: "Websites and web apps",
    accentTitle: "built to perform.",
    intro:
      "We design and build fast, secure websites, online stores and web apps with Next.js and WordPress for businesses in the US, UK, Canada and Australia. Every site is built to load quickly, work on any device and be easy for search engines to read.",
    pills: ["Next.js & React", "WordPress", "Headless commerce", "Custom web apps", "Core Web Vitals", "SEO built in"],
    primaryLabel: "Get a free website review",
  },
  services: {
    eyebrow: "What we build",
    title: "Three ways",
    accent: "we can help.",
    intro: "From a company website to a full web application, every project starts with what your business needs it to do.",
    items: [
      {
        name: "Next.js Websites",
        path: "/services/web-dev/nextjs-architectures",
        desc: "Fast, modern websites built with Next.js and React for companies that need speed, flexibility and room to grow.",
        points: ["Server-rendered pages that search engines can read", "Content managed in a headless CMS or WordPress", "Hosting on Vercel, AWS or your own servers"],
        icon: Code2,
        color: "#6324FC",
      },
      {
        name: "Headless Commerce",
        path: "/services/web-dev/headless-commerce",
        desc: "Online stores with a custom front end on top of Shopify or another commerce platform.",
        points: ["Fast product and category pages", "Shopify, WooCommerce or custom back ends", "Product data and structured data for search"],
        icon: ShoppingCart,
        color: "#00E5FF",
      },
      {
        name: "Custom Web Apps",
        path: "/services/web-dev/custom-web-apps",
        desc: "Portals, dashboards, booking systems and SaaS products built around your workflow.",
        points: ["User accounts, roles and permissions", "Integrations with your existing tools", "Clear documentation and handover"],
        icon: AppWindow,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we build",
    title: "What every site",
    accent: "gets from us.",
    items: [
      { title: "Speed", desc: "Optimised images, lean code and caching, checked against Core Web Vitals before launch.", icon: Gauge, color: "#6324FC" },
      { title: "Security", desc: "Security headers, updated dependencies and backups set up from day one.", icon: ShieldCheck, color: "#00E5FF" },
      { title: "SEO foundations", desc: "Clean URLs, metadata, structured data and a sitemap built in, not added later.", icon: Search, color: "#FF2D55" },
      { title: "Easy to maintain", desc: "Code and content your team or another developer can update without starting over.", icon: Wrench, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From first call",
    accent: "to launch.",
    steps: [
      { title: "Discovery", desc: "We learn about your business, customers and goals, and agree what the site must do." },
      { title: "Design", desc: "We plan the structure and design key pages for you to review before any code is written." },
      { title: "Build", desc: "We develop the site, share progress on a staging link and test on real devices." },
      { title: "Launch and support", desc: "We launch, check speed and SEO, train your team and stay available for updates." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Websites and apps",
    accent: "we have built.",
    items: [
      { name: "The Ultrasound Source", slug: "the-ultrasound-source", img: "/assets/tuss.png", desc: "Headless e-commerce and quote requests for a medical imaging supplier." },
      { name: "Deliver My Motor", slug: "deliver-my-motor", img: "/assets/deliver-my-motor.png", desc: "A full-stack vehicle transport booking platform in the UK." },
      { name: "Salam Medical", slug: "salam-medical", img: "/assets/salam-medical.png", desc: "A bilingual hospital and home healthcare website with online booking." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    intro: "We pick tools for your project, not the other way round.",
    groups: [
      { label: "Front end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { label: "CMS & commerce", items: ["WordPress", "Shopify", "Sanity", "Strapi", "WooCommerce"] },
      { label: "Back end & hosting", items: ["Node.js", "PostgreSQL", "MongoDB", "Vercel", "AWS"] },
    ],
  },
  faqs: [
    { q: "Should we use Next.js or WordPress?", a: "It depends on your needs. WordPress is a good choice when your team wants to edit content easily and the site is mostly pages and posts. Next.js suits sites that need more speed, custom features or app-like behaviour. We recommend one after learning about your project." },
    { q: "How long does a website take?", a: "A typical business website takes about 4 to 8 weeks. Online stores and custom web apps take longer and are planned in stages. We give you a timeline after discovery." },
    { q: "Can you redesign our existing website?", a: "Yes. We can rebuild it on a new platform or improve the current one, and we keep your existing URLs and content in mind so you do not lose search traffic." },
    { q: "Will our site be fast?", a: "We build for speed from the start and test against Core Web Vitals before launch. Final results also depend on hosting, third-party scripts and content, which we advise you on." },
    { q: "Do you provide support after launch?", a: "Yes. We offer ongoing support for updates, fixes, security and new features." },
    { q: "Who owns the website and code?", a: "You do. Once the project is paid, the code, design and content are yours, and accounts are set up in your name." },
  ],
  cta: {
    title: "Let's plan",
    accent: "your website.",
    text: "Tell us about your business and what your website needs to do. We will review your current site and suggest the best way forward.",
    action: "Get a free website review",
  },
};

export default function WebDevClient() {
  return <PillarPage content={content} />;
}
