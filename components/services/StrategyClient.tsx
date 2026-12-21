"use client";

import { RefreshCcw, BarChart3, ScanSearch, Compass, Layers, HandHelping, Users } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/strategy",
  name: "Strategy",
  description:
    "UX audits, reporting dashboards and digital transformation plans that show what is holding your business back and what to do next.",
  modalLabel: "Strategy",
  hero: {
    eyebrow: "Strategy",
    title: "Clear plans for",
    accentTitle: "digital growth.",
    intro:
      "We review your website, data and processes, find what is holding you back and plan the next steps, from UX audits and reporting dashboards to moving off outdated systems.",
    pills: ["UX audits", "Analytics dashboards", "Digital transformation", "Roadmaps", "Process review", "Hands-on delivery"],
    primaryLabel: "Plan your next step",
  },
  services: {
    eyebrow: "What we do",
    title: "Three ways",
    accent: "we can help.",
    intro: "Strategy work that ends in a clear plan, and help delivering it if you want it.",
    items: [
      {
        name: "Digital Transformation",
        path: "/services/strategy/digital-transformation",
        desc: "Move from manual work and outdated systems to modern tools, one step at a time.",
        points: ["Process and systems review", "Staged roadmap", "Delivery and team training"],
        icon: RefreshCcw,
        color: "#6324FC",
      },
      {
        name: "Business Intelligence",
        path: "/services/strategy/business-intelligence",
        desc: "Dashboards that bring your website, marketing and sales data into one clear view.",
        points: ["Looker Studio or Power BI dashboards", "Connected data sources", "Agreed KPI definitions"],
        icon: BarChart3,
        color: "#00E5FF",
      },
      {
        name: "UX Audits",
        path: "/services/strategy/ux-audits",
        desc: "An expert review of your website or app, with a prioritised list of fixes.",
        points: ["Usability and accessibility review", "Key user journeys tested", "Fixes ranked by impact"],
        icon: ScanSearch,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we work",
    title: "Strategy that",
    accent: "gets used.",
    items: [
      { title: "Start with goals", desc: "We begin with the decisions and results that matter to your business.", icon: Compass, color: "#6324FC" },
      { title: "Small steps", desc: "We plan changes in stages, starting with what brings value soonest.", icon: Layers, color: "#00E5FF" },
      { title: "We can deliver it", desc: "Our designers, developers and SEO team can carry out the plan with you.", icon: HandHelping, color: "#FF2D55" },
      { title: "Your team included", desc: "We involve the people who will use the result and train them along the way.", icon: Users, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "Our process",
    title: "From questions",
    accent: "to a plan.",
    steps: [
      { title: "Discover", desc: "We interview your team and review your website, data and tools." },
      { title: "Analyse", desc: "We find the main problems and opportunities and check them against your data." },
      { title: "Plan", desc: "We agree priorities and a roadmap you can act on." },
      { title: "Deliver", desc: "We help you carry out the plan, or hand it to your team with clear guidance." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Platforms and dashboards",
    accent: "we have built.",
    items: [
      { name: "Odyssey", slug: "odyssey", img: "/assets/odyssey.png", desc: "A multi-tenant SaaS platform with real-time dashboards and role-based access." },
      { name: "Trader SME", slug: "trader-sme", img: "/assets/trader-sme-featured.png", desc: "A trading dashboard web app for small businesses." },
      { name: "Deliver My Motor", slug: "deliver-my-motor", img: "/assets/deliver-my-motor.png", desc: "A booking platform that replaced manual quoting for vehicle transport." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    groups: [
      { label: "Analytics & BI", items: ["Google Analytics 4", "Looker Studio", "Power BI", "BigQuery"] },
      { label: "UX research", items: ["Microsoft Clarity", "Hotjar", "Figma", "Maze"] },
      { label: "Planning & delivery", items: ["Notion", "Jira", "Miro", "Google Workspace"] },
    ],
  },
  faqs: [
    { q: "What does a strategy project deliver?", a: "Usually a clear written plan with priorities, timelines and options, plus a walkthrough with your team. Depending on scope it may also include dashboards, audits or prototypes." },
    { q: "Can you also carry out the plan?", a: "Yes. Our design, development, SEO and marketing teams can deliver the work, or we can hand it to your own team." },
    { q: "How long does it take?", a: "A focused audit or plan usually takes a few weeks. Larger transformation work is planned in stages." },
    { q: "Do we need to change all our tools?", a: "No. We keep what works and only suggest new tools when they clearly help." },
    { q: "Do you guarantee results?", a: "We do not promise specific revenue figures. We agree measurable goals with you, track them and report honestly on progress." },
  ],
  cta: {
    title: "Start with",
    accent: "a clear plan.",
    text: "Tell us what is holding your business back. We will suggest a first step and what it would involve.",
    action: "Plan your next step",
  },
};

export default function StrategyClient() {
  return <PillarPage content={content} />;
}
