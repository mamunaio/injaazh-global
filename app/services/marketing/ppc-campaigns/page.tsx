import { Search, Share2, Target, LineChart } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "ppc-campaigns",
  name: "PPC Campaigns",
  description:
    "Google Ads and Meta Ads campaigns set up, tracked and managed around the leads and sales that matter to your business.",
  parent: { name: "Marketing", path: "/services/marketing" },
  hero: {
    division: "MARKETING // PAID ADS",
    title: "Paid ads built around",
    accentTitle: "real leads.",
    action: "REVIEW YOUR ADS",
    intro:
      "We plan, build and manage Google Ads and Meta Ads campaigns with proper conversion tracking, so you can see which ads bring leads and sales and where your budget is wasted.",
    diagram: {
      description: "Ad campaigns send traffic to landing pages, and tracking measures the leads they bring.",
      entry: "Ads",
      service: "Landing",
      primary: "Leads",
      secondary: "Tracking",
    },
  },
  features: {
    eyebrow: "What we manage",
    title: "Campaigns that are",
    accent: "easy to measure.",
    intro: "Paid ads only make sense when you know what each lead costs. Tracking comes first.",
    items: [
      { title: "Google Search Ads", desc: "Campaigns for the search terms your customers use when they are ready to buy.", icon: Search, color: "#6324FC" },
      { title: "Meta Ads", desc: "Facebook and Instagram campaigns for awareness, retargeting and lead generation.", icon: Share2, color: "#00E5FF" },
      { title: "Conversion tracking", desc: "Google Analytics 4, Google Ads and Meta tracking set up for forms, calls and purchases.", icon: Target, color: "#FF2D55" },
      { title: "Reporting", desc: "Clear reports on spend, leads and cost per lead, not just clicks and impressions.", icon: LineChart, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "PPC management helps",
    accent: "when…",
    intro: "Ads can bring leads quickly, but only if the account, tracking and landing pages are set up properly.",
    items: [
      "You spend on ads but do not know which ones bring leads",
      "Your cost per lead keeps rising",
      "You want leads faster than SEO alone can deliver",
      "Your ads send traffic to your home page instead of a landing page",
      "You are launching in a new country or city",
      "Nobody has looked at your ad account in months",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "Set up properly,",
    accent: "then improve.",
    steps: [
      { title: "Account and tracking review", desc: "We check your existing account, tracking and landing pages, or set them up from scratch." },
      { title: "Campaign plan", desc: "We agree goals, budget, locations, audiences and keywords with you." },
      { title: "Build and launch", desc: "We write the ads, build the campaigns and make sure every conversion is recorded." },
      { title: "Manage and report", desc: "We adjust bids, keywords and ads regularly and report on cost per lead and results." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A clear view of",
    accent: "your ad spend.",
    items: [
      { title: "Account audit", desc: "A list of what is working, what is wasting budget and what to fix first." },
      { title: "Tracking setup", desc: "Conversion tracking for forms, calls and purchases, tested before launch." },
      { title: "Campaign structure", desc: "Campaigns and ad groups organised by service, location or audience." },
      { title: "Ad copy and creative briefs", desc: "Ad text written by us, plus briefs or designs for image ads where in scope." },
      { title: "Landing page recommendations", desc: "Suggestions, or new pages, so each campaign sends people to a relevant page." },
      { title: "Monthly reports", desc: "Spend, leads, cost per lead and the changes we made, in plain language." },
    ],
  },
  related: [
    { name: "Conversion Optimization", path: "/services/marketing/conversion-optimization", desc: "Getting more leads from the traffic your ads already bring." },
    { name: "Growth Automation", path: "/services/marketing/growth-automation", desc: "Following up on every lead automatically." },
    { name: "Copywriting", path: "/services/content/copywriting", desc: "Ad and landing page copy that matches what people searched for." },
  ],
  faqs: [
    { q: "How much should we spend on ads?", a: "It depends on your market, location and what a customer is worth to you. We suggest a starting budget after reviewing your goals and competition, and adjust it based on results." },
    { q: "Do you charge a percentage of ad spend?", a: "We quote a management fee based on the scope of work. Your ad budget is paid directly to Google or Meta from your own account." },
    { q: "Who owns the ad accounts?", a: "You do. We work inside your accounts with access you grant, so the data and history stay with you." },
    { q: "How soon will we see results?", a: "Ads can bring traffic within days of launch. It usually takes a few weeks of data to see a reliable cost per lead and improve from there." },
    { q: "Can you work with our existing campaigns?", a: "Yes. We start with an audit and improve what you have rather than rebuilding everything by default." },
  ],
  cta: {
    title: "Find out what your ads",
    accent: "are really doing.",
    text: "Share your current ad accounts or goals. We will review your setup and tell you where the budget is going.",
    action: "Review your ads",
  },
};

export default function PpcCampaignsPage() {
  return <SubServicePage content={content} />;
}
