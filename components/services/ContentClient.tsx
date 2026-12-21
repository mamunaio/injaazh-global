"use client";

import { PenLine, BookOpen, MessageSquareQuote, Users, Search, CheckCheck, Globe2 } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/content",
  name: "Content",
  description:
    "Website copy, blog articles and brand messaging written in clear, natural English for customers in the US, UK, Canada and Australia.",
  modalLabel: "Content",
  hero: {
    eyebrow: "Content",
    title: "Words that explain",
    accentTitle: "and sell.",
    intro:
      "We write website copy, blog articles and brand messaging in clear, natural English for customers in the US, UK, Canada and Australia, planned around what your customers search for.",
    pills: ["Website copy", "Blog articles", "Brand messaging", "SEO-focused writing", "Written and edited by people", "Revisions included"],
    primaryLabel: "Discuss your content",
  },
  services: {
    eyebrow: "What we write",
    title: "Three kinds of",
    accent: "content.",
    intro: "From the story behind your brand to the words on every page.",
    items: [
      {
        name: "Copywriting",
        path: "/services/content/copywriting",
        desc: "Website, landing page, ad and email copy that helps visitors decide.",
        points: ["Home, service and landing pages", "Ad and email copy", "Titles and meta descriptions"],
        icon: PenLine,
        color: "#6324FC",
      },
      {
        name: "Editorial Writing",
        path: "/services/content/editorial-writing",
        desc: "Blog articles and guides that answer your customers' questions and support SEO.",
        points: ["Content plan and topic research", "Researched, edited articles", "Updates to older content"],
        icon: BookOpen,
        color: "#00E5FF",
      },
      {
        name: "Brand Narrative",
        path: "/services/content/brand-narrative",
        desc: "Positioning, brand story and voice so every page and person tells the same story.",
        points: ["Positioning and key messages", "Brand story", "Voice and tone guidelines"],
        icon: MessageSquareQuote,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we write",
    title: "Content written",
    accent: "for people first.",
    items: [
      { title: "Customer research", desc: "We learn how your customers describe their problems before we write a word.", icon: Users, color: "#6324FC" },
      { title: "Search-aware", desc: "Each page and article is planned around the terms people actually search for.", icon: Search, color: "#00E5FF" },
      { title: "Edited by people", desc: "Every piece is written, edited and fact-checked by our team.", icon: CheckCheck, color: "#FF2D55" },
      { title: "Natural English", desc: "Copy that reads naturally for US, UK, Canadian or Australian readers.", icon: Globe2, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "Our process",
    title: "From brief",
    accent: "to published.",
    steps: [
      { title: "Brief", desc: "We learn about your business, customers, competitors and goals." },
      { title: "Plan", desc: "We agree the pages or topics, key messages and target search terms." },
      { title: "Write and edit", desc: "We write drafts, edit them carefully and revise with your feedback." },
      { title: "Publish", desc: "We publish to your site or hand over files ready to use." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Websites where",
    accent: "words matter.",
    items: [
      { name: "Salam Medical", slug: "salam-medical", img: "/assets/salam-medical.png", desc: "Clear, trustworthy healthcare content in English and Arabic." },
      { name: "The Ultrasound Source", slug: "the-ultrasound-source", img: "/assets/tuss.png", desc: "Accurate product and buying content for medical equipment." },
      { name: "AKA Moving", slug: "aka-moving", img: "/assets/aka-moving.png", desc: "Bilingual English and French content for a Canadian moving company." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    groups: [
      { label: "Research", items: ["Google Search Console", "Ahrefs", "Semrush", "AnswerThePublic"] },
      { label: "Writing & editing", items: ["Google Docs", "Grammarly", "Hemingway Editor"] },
      { label: "Publishing", items: ["WordPress", "Sanity", "Webflow", "Shopify"] },
    ],
  },
  faqs: [
    { q: "Do you use AI to write content?", a: "We may use AI tools to help with research, but all content is planned, written, edited and fact-checked by people." },
    { q: "How do you learn enough about our business?", a: "We start with a questionnaire and a call, review your existing material and competitors, and ask follow-up questions as we write." },
    { q: "Is the content written for SEO?", a: "Yes. Pages and articles are planned around target search terms and include titles, meta descriptions and headings, while still reading naturally." },
    { q: "How many revisions are included?", a: "Most projects include two rounds of revisions per piece. We agree this in the proposal." },
    { q: "Who owns the content?", a: "Once paid, all content is yours to publish, edit and reuse." },
  ],
  cta: {
    title: "Let's talk about",
    accent: "your content.",
    text: "Tell us what you need written and who it is for. We will suggest where to start.",
    action: "Discuss your content",
  },
};

export default function ContentClient() {
  return <PillarPage content={content} />;
}
