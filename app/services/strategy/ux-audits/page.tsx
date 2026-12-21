import { ScanSearch, Accessibility, Route, Gauge } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "ux-audits",
  name: "UX Audits",
  description:
    "An expert review of your website or app's usability, accessibility and key user journeys, with a prioritised list of fixes.",
  parent: { name: "Strategy", path: "/services/strategy" },
  hero: {
    division: "STRATEGY // UX AUDIT",
    title: "Find what is stopping",
    accentTitle: "your users.",
    action: "REQUEST A UX AUDIT",
    intro:
      "We review your website or app screen by screen, test the journeys that matter most and give you a clear, prioritised list of usability and accessibility problems to fix.",
    diagram: {
      description: "Reviewing screens and user journeys produces findings and a prioritised fix plan.",
      entry: "Screens",
      service: "Review",
      primary: "Findings",
      secondary: "Fix plan",
    },
  },
  features: {
    eyebrow: "What we review",
    title: "The problems your",
    accent: "analytics cannot explain.",
    intro: "Numbers show where people leave. A UX audit shows why.",
    items: [
      { title: "Usability review", desc: "Each key screen checked against established usability principles.", icon: ScanSearch, color: "#6324FC" },
      { title: "Accessibility check", desc: "A review against key WCAG 2.2 criteria such as contrast, keyboard use and labels.", icon: Accessibility, color: "#00E5FF" },
      { title: "User journeys", desc: "Step-by-step walkthroughs of tasks like signing up, booking or buying.", icon: Route, color: "#FF2D55" },
      { title: "Speed and mobile", desc: "How fast and usable your key pages are on real phones.", icon: Gauge, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "A UX audit helps",
    accent: "when…",
    intro: "An audit is a fast way to get an outside view before you spend on a redesign.",
    items: [
      "Users drop off at a step and you are not sure why",
      "Support keeps getting the same questions",
      "You are planning a redesign and want to know what to fix",
      "Your product has grown and the interface feels cluttered",
      "You need to check accessibility before a launch or tender",
      "Your team is too close to the product to see its problems",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "A focused review,",
    accent: "clear results.",
    steps: [
      { title: "Scope", desc: "We agree the screens, user groups and journeys to review, and look at your analytics." },
      { title: "Review", desc: "We go through each journey on desktop and mobile, noting every problem with screenshots." },
      { title: "Prioritise", desc: "We rate each problem by how much it affects users and how hard it is to fix." },
      { title: "Present", desc: "We walk your team through the findings and answer questions." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "Findings your team",
    accent: "can act on.",
    items: [
      { title: "Audit report", desc: "Every issue explained with a screenshot, why it matters and how to fix it." },
      { title: "Priority list", desc: "Issues ranked by severity and effort, so you know where to start." },
      { title: "Accessibility notes", desc: "Key accessibility problems with the WCAG criteria they relate to." },
      { title: "Quick wins", desc: "Changes your team can make in days, separated from larger design work." },
      { title: "Recommendations", desc: "Sketches or examples for the most important fixes." },
      { title: "Walkthrough session", desc: "A recorded call where we explain the findings to your team." },
    ],
  },
  related: [
    { name: "Conversion Optimization", path: "/services/marketing/conversion-optimization", desc: "Testing fixes to see which ones bring more leads." },
    { name: "Design Systems", path: "/services/ui-ux-design/design-systems", desc: "Consistent components that prevent the same issues coming back." },
    { name: "Digital Transformation", path: "/services/strategy/digital-transformation", desc: "Planning larger changes to your systems and processes." },
  ],
  faqs: [
    { q: "Is a UX audit the same as user testing?", a: "No. An audit is an expert review. User testing watches real users try tasks. We can add a small round of user testing if you want both." },
    { q: "How long does an audit take?", a: "Most audits take one to three weeks, depending on how many screens and journeys are in scope." },
    { q: "Do you need access to our analytics?", a: "It helps. Analytics show where users drop off, so we can focus the review on the steps that matter most." },
    { q: "Will you fix the problems too?", a: "We can. Many clients have us design and build the fixes after the audit; others hand the report to their own team." },
    { q: "Does the audit cover accessibility compliance?", a: "It covers key accessibility issues against WCAG criteria. A full formal compliance audit is a larger piece of work we can scope separately." },
  ],
  cta: {
    title: "Get an outside view",
    accent: "of your product.",
    text: "Tell us which website or app you want reviewed and what worries you about it. We will suggest a scope for the audit.",
    action: "Request a UX audit",
  },
};

export default function UxAuditsPage() {
  return <SubServicePage content={content} />;
}
