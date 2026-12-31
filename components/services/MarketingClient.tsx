"use client";

import { MousePointerClick, Workflow, FlaskConical, Target, BarChart3, Wallet, MessageSquare } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/marketing",
  name: "Marketing",
  description:
    "Google and Meta ad campaigns, conversion optimisation and marketing automation, with tracking set up first so you can see which spend brings leads.",
  modalLabel: "Marketing",
  hero: {
    eyebrow: "Marketing",
    title: "Marketing that is",
    accentTitle: "measured in leads.",
    intro:
      "We run Google and Meta ad campaigns, conversion optimisation and marketing automation, with tracking set up first so you can see which spend brings leads and sales.",
    pills: ["Google Ads", "Meta Ads", "Conversion tracking", "Conversion optimisation", "Marketing automation", "Clear reporting"],
    primaryLabel: "Review your marketing",
  },
  services: {
    eyebrow: "What we do",
    title: "Three ways to get",
    accent: "more leads.",
    intro: "Bring in the right visitors, turn more of them into leads, and follow up with every one.",
    items: [
      {
        name: "PPC Campaigns",
        path: "/services/marketing/ppc-campaigns",
        desc: "Google Ads and Meta Ads campaigns managed around cost per lead, not clicks.",
        points: ["Search, display and social campaigns", "Conversion tracking set up first", "Monthly reports on spend and leads"],
        icon: MousePointerClick,
        color: "#6324FC",
      },
      {
        name: "Conversion Optimization",
        path: "/services/marketing/conversion-optimization",
        desc: "Find where visitors drop off and improve pages and forms so more of them get in touch.",
        points: ["Analytics and heatmap review", "A/B testing where traffic allows", "Shorter, clearer forms"],
        icon: FlaskConical,
        color: "#00E5FF",
      },
      {
        name: "Growth Automation",
        path: "/services/marketing/growth-automation",
        desc: "Connect forms, CRM and email so every lead is saved and followed up quickly.",
        points: ["CRM setup and lead routing", "Automated follow-up emails", "Instant new-lead alerts"],
        icon: Workflow,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we work",
    title: "Marketing you",
    accent: "can measure.",
    items: [
      { title: "Tracking first", desc: "We make sure every form, call and sale is recorded before we spend your budget.", icon: Target, color: "#6324FC" },
      { title: "Cost per lead", desc: "We judge campaigns by what each lead costs, not by clicks or impressions.", icon: BarChart3, color: "#00E5FF" },
      { title: "Your accounts", desc: "Ad budgets are paid from your own accounts, so the data and history stay with you.", icon: Wallet, color: "#FF2D55" },
      { title: "Plain reporting", desc: "Monthly reports that explain what we did, what happened and what is next.", icon: MessageSquare, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "Our process",
    title: "From review",
    accent: "to results.",
    steps: [
      { title: "Review", desc: "We check your current ads, tracking, website and goals." },
      { title: "Plan", desc: "We agree channels, budget, audiences and what a good lead looks like." },
      { title: "Launch", desc: "We set up tracking, campaigns and landing pages, and test everything before going live." },
      { title: "Improve", desc: "We adjust campaigns and pages based on results and report every month." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Lead-focused",
    accent: "websites we built.",
    intro: "Marketing works best on a site built to turn visitors into enquiries.",
    items: [
      { name: "Montreal Moving", slug: "montreal-moving", img: "/assets/montreal-moving-featured.png", desc: "A moving website built around quote requests and local search." },
      { name: "Across Canada Movers", slug: "across-canada-movers", img: "/assets/across-canada-movers-featured.png", desc: "A long-distance moving website with an online booking portal." },
      { name: "Exhaust Clean", slug: "exhaust-clean", img: "/assets/exhaust-clean.png", desc: "An automotive service design demo with vehicle categories and a contact form." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    groups: [
      { label: "Advertising", items: ["Google Ads", "Meta Ads Manager", "Microsoft Ads", "LinkedIn Ads"] },
      { label: "Tracking & analytics", items: ["Google Analytics 4", "Google Tag Manager", "Microsoft Clarity", "Looker Studio"] },
      { label: "CRM & email", items: ["HubSpot", "Zoho", "Mailchimp", "Brevo", "Zapier"] },
    ],
  },
  faqs: [
    { q: "How much should we spend on ads?", a: "It depends on your market, location and what a customer is worth to you. We suggest a starting budget after reviewing your goals and adjust it based on results." },
    { q: "Who owns the ad accounts?", a: "You do. We work inside your accounts with access you grant, and your ad budget is paid directly to Google or Meta." },
    { q: "How soon will we see results?", a: "Ads can bring traffic within days of launch. It usually takes a few weeks of data to see a reliable cost per lead and start improving it." },
    { q: "Do you guarantee a return on ad spend?", a: "No. Results depend on your market, offer and website. We set clear targets with you, track them openly and tell you honestly what is and is not working." },
    { q: "Can you work with our existing campaigns?", a: "Yes. We start with an audit and improve what you have rather than rebuilding everything by default." },
  ],
  cta: {
    title: "Find out where your",
    accent: "marketing budget goes.",
    text: "Share your current campaigns or goals. We will review your setup and tell you what to fix first.",
    action: "Review your marketing",
  },
};

export default function MarketingClient() {
  return <PillarPage content={content} />;
}
