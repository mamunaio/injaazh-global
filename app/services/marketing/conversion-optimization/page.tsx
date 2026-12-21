import { Activity, FlaskConical, FormInput, Smartphone } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "conversion-optimization",
  name: "Conversion Optimization",
  description:
    "Analytics review, user research and A/B testing to turn more of your existing website visitors into leads and customers.",
  parent: { name: "Marketing", path: "/services/marketing" },
  hero: {
    division: "MARKETING // CRO",
    title: "More leads from",
    accentTitle: "the same traffic.",
    action: "FIND YOUR LEAKS",
    intro:
      "We study how visitors use your website, find where they hesitate or leave, and improve pages, forms and calls to action so more of them get in touch or buy.",
    diagram: {
      description: "Analytics and research lead to changes that are tested before they go live for everyone.",
      entry: "Data",
      service: "Test",
      primary: "Leads",
      secondary: "Insights",
    },
  },
  features: {
    eyebrow: "What we improve",
    title: "Small changes,",
    accent: "measured properly.",
    intro: "We change things based on evidence, not opinion, and measure whether each change helped.",
    items: [
      { title: "Analytics review", desc: "We check your tracking and find the pages and steps where visitors drop off.", icon: Activity, color: "#6324FC" },
      { title: "A/B testing", desc: "Testing headlines, layouts and calls to action against the current version.", icon: FlaskConical, color: "#00E5FF" },
      { title: "Forms and checkout", desc: "Shorter, clearer forms and checkouts that more people finish.", icon: FormInput, color: "#FF2D55" },
      { title: "Mobile experience", desc: "Fixing slow pages, small buttons and layouts that break on phones.", icon: Smartphone, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "CRO helps",
    accent: "when…",
    intro: "Optimisation pays off most when you already have steady traffic but too few enquiries or sales.",
    items: [
      "You get visitors but few enquiries or sales",
      "Many people start your form or checkout but do not finish",
      "Your mobile conversion rate is much lower than desktop",
      "You pay for ads and want more from every click",
      "You have opinions about what to change but no data",
      "Your site was redesigned and results dropped",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "Evidence first,",
    accent: "then changes.",
    steps: [
      { title: "Check tracking", desc: "We make sure conversions are recorded correctly before drawing any conclusions." },
      { title: "Research", desc: "We review analytics, session recordings, heatmaps and, where possible, customer feedback." },
      { title: "Prioritise", desc: "We list the problems we find and rank fixes by likely impact and effort." },
      { title: "Test and report", desc: "We test changes where traffic allows, or roll out clear fixes directly, and report on the results." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A clear list of",
    accent: "what to fix.",
    items: [
      { title: "Tracking check", desc: "Confirmation that your key conversions are measured correctly, with fixes if not." },
      { title: "Conversion audit", desc: "The main problems on your key pages, with screenshots and evidence." },
      { title: "Prioritised roadmap", desc: "Fixes and test ideas ranked by impact and effort." },
      { title: "Test designs", desc: "Wireframes or copy for each test, ready to build." },
      { title: "Implemented changes", desc: "Where in scope, we build the changes on your site ourselves." },
      { title: "Results reports", desc: "What we tested, what changed and what we recommend next." },
    ],
  },
  related: [
    { name: "PPC Campaigns", path: "/services/marketing/ppc-campaigns", desc: "Paid traffic that benefits from pages that convert." },
    { name: "UX Audits", path: "/services/strategy/ux-audits", desc: "A deeper look at usability problems across your product or site." },
    { name: "Copywriting", path: "/services/content/copywriting", desc: "Clearer headlines and calls to action to test." },
  ],
  faqs: [
    { q: "How much traffic do we need for A/B testing?", a: "Reliable tests need enough visitors and conversions to reach a clear result. If your traffic is lower, we focus on fixing clear problems found in research instead of running tests." },
    { q: "What tools do you use?", a: "Usually Google Analytics 4 plus a heatmap and recording tool such as Microsoft Clarity or Hotjar, and a testing tool where needed." },
    { q: "Will changes hurt our SEO?", a: "No, when done properly. Tests are set up following Google's guidance, and permanent changes keep your content and structure search-friendly." },
    { q: "How long does a project take?", a: "An audit and roadmap usually take a few weeks. Ongoing testing runs month to month." },
    { q: "Can you make the changes or do we need our own developer?", a: "We can do both: build the changes ourselves or give your developers clear designs and specifications." },
  ],
  cta: {
    title: "Find out where",
    accent: "visitors drop off.",
    text: "Share your website and goals. We will look at your key pages and tell you where the biggest opportunities are.",
    action: "Find your leaks",
  },
};

export default function ConversionOptimizationPage() {
  return <SubServicePage content={content} />;
}
