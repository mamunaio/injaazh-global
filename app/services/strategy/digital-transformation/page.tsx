import { ClipboardList, Map, ServerCog, GraduationCap } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "digital-transformation",
  name: "Digital Transformation",
  description:
    "Planning and delivering the move from manual processes and outdated systems to modern websites, tools and workflows.",
  parent: { name: "Strategy", path: "/services/strategy" },
  hero: {
    division: "STRATEGY // TRANSFORMATION",
    title: "From outdated systems",
    accentTitle: "to modern tools.",
    action: "PLAN YOUR NEXT STEP",
    intro:
      "We help you replace manual work and outdated systems with modern websites, tools and workflows, starting with a clear plan and moving step by step so the business keeps running.",
    diagram: {
      description: "A review of current systems leads to a roadmap and the move to modern tools.",
      entry: "Current",
      service: "Roadmap",
      primary: "Systems",
      secondary: "Team",
    },
  },
  features: {
    eyebrow: "What we help with",
    title: "Change in",
    accent: "manageable steps.",
    intro: "Transformation does not have to mean replacing everything at once.",
    items: [
      { title: "Process review", desc: "Mapping how work gets done today and where time and money are lost.", icon: ClipboardList, color: "#6324FC" },
      { title: "Roadmap", desc: "A step-by-step plan, ordered by business value and risk.", icon: Map, color: "#00E5FF" },
      { title: "Platform modernisation", desc: "Replacing outdated websites and internal tools with modern, maintainable software.", icon: ServerCog, color: "#FF2D55" },
      { title: "Team adoption", desc: "Training and documentation so your team actually uses the new tools.", icon: GraduationCap, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "Transformation helps",
    accent: "when…",
    intro: "It usually starts with one painful process. Fixing it well often shows what to tackle next.",
    items: [
      "Key work still runs on spreadsheets, email and paper",
      "Your website or internal system is old and hard to change",
      "Different tools do not share data",
      "Growth means hiring people just to handle admin",
      "You have tried new software but the team went back to old habits",
      "You know things must change but not where to start",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "Plan carefully,",
    accent: "deliver in stages.",
    steps: [
      { title: "Discover", desc: "We interview your team, map current processes and review the systems you use." },
      { title: "Plan", desc: "We agree goals, priorities and a roadmap, starting with the change that brings value soonest." },
      { title: "Deliver in stages", desc: "We build or configure each part, test it with your team and move data across safely." },
      { title: "Support adoption", desc: "We train your team, document the new setup and stay available as it settles in." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A clear plan and",
    accent: "working systems.",
    items: [
      { title: "Current-state review", desc: "How your processes and systems work today, with the main problems highlighted." },
      { title: "Roadmap", desc: "A staged plan with priorities, rough timelines and options." },
      { title: "Tool recommendations", desc: "Which systems to keep, replace or build, with reasons." },
      { title: "Delivered systems", desc: "Websites, tools or integrations built and configured stage by stage." },
      { title: "Data migration", desc: "Moving your data to new systems carefully, with checks." },
      { title: "Training and documentation", desc: "Guides and sessions so your team is confident with the new tools." },
    ],
  },
  related: [
    { name: "Custom Web Apps", path: "/services/web-dev/custom-web-apps", desc: "Custom software when off-the-shelf tools do not fit." },
    { name: "Business Intelligence", path: "/services/strategy/business-intelligence", desc: "Dashboards that show whether the changes are working." },
    { name: "Growth Automation", path: "/services/marketing/growth-automation", desc: "Automating lead handling and follow-up." },
  ],
  faqs: [
    { q: "Do we have to replace all our systems at once?", a: "No. We usually recommend starting with one high-value area and changing things in stages to reduce risk." },
    { q: "How long does a transformation project take?", a: "A discovery and roadmap usually takes a few weeks. Delivery depends on the scope and is planned stage by stage." },
    { q: "Can you work with our existing software?", a: "Yes. We keep tools that work well and connect them where possible, rather than replacing everything." },
    { q: "How do you avoid disrupting the business?", a: "We plan changes in small steps, test with your team before switching over and keep the old system available until the new one is proven." },
    { q: "Do you provide support after launch?", a: "Yes. We offer ongoing support and can continue with the next stages of the roadmap." },
  ],
  cta: {
    title: "Start with",
    accent: "a clear plan.",
    text: "Tell us which process or system is holding you back. We will suggest a first step and what it would involve.",
    action: "Plan your next step",
  },
};

export default function DigitalTransformationPage() {
  return <SubServicePage content={content} />;
}
