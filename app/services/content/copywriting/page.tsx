import { FileText, MousePointerClick, Megaphone, Mail } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "copywriting",
  name: "Copywriting",
  description:
    "Website, landing page, ad and email copy written for your customers, so visitors understand your offer and know what to do next.",
  parent: { name: "Content", path: "/services/content" },
  hero: {
    division: "CONTENT // COPYWRITING",
    title: "Copy that helps",
    accentTitle: "visitors decide.",
    action: "DISCUSS YOUR COPY",
    intro:
      "We write website, landing page, ad and email copy in clear English for customers in the US, UK, Canada and Australia, so visitors understand your offer quickly and know what to do next.",
    diagram: {
      description: "Customer research shapes the copy used on your website, landing pages and ads.",
      entry: "Research",
      service: "Copy",
      primary: "Pages",
      secondary: "Ads",
    },
  },
  features: {
    eyebrow: "What we write",
    title: "Words for every step",
    accent: "of the buying journey.",
    intro: "Each piece of copy has one job. We write it around what your customer needs to know at that point.",
    items: [
      { title: "Website pages", desc: "Home, service and about pages that explain what you do, who it is for and why to choose you.", icon: FileText, color: "#6324FC" },
      { title: "Landing pages", desc: "Focused pages for one offer or campaign, with one clear call to action.", icon: MousePointerClick, color: "#00E5FF" },
      { title: "Ad copy", desc: "Headlines and descriptions for Google and Meta ads that match the page people land on.", icon: Megaphone, color: "#FF2D55" },
      { title: "Email copy", desc: "Welcome, follow-up and offer emails that sound like your brand and lead to a next step.", icon: Mail, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "Copywriting helps",
    accent: "when…",
    intro: "Good design cannot fix copy that leaves people unsure. These are the signs we look for.",
    items: [
      "Visitors land on your site but few get in touch",
      "Your pages describe features but not the problem you solve",
      "You are launching a new offer, service or website",
      "Your ads get clicks but the landing page does not convert",
      "Different pages sound like different companies",
      "You sell to English-speaking markets and want copy that reads naturally there",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From research to",
    accent: "published copy.",
    steps: [
      { title: "Research", desc: "We review your offer, competitors, customer reviews and questions to learn how your customers describe their problem." },
      { title: "Structure", desc: "We plan each page or asset: the main message, the order of sections and the call to action." },
      { title: "Write and review", desc: "We write the copy and revise it with you, usually in two review rounds." },
      { title: "Publish and improve", desc: "We help put the copy live and, where traffic allows, test headlines and calls to action." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "Ready-to-use",
    accent: "copy.",
    items: [
      { title: "Messaging summary", desc: "Your main message, key benefits and proof points on one page, so every writer and designer uses the same story." },
      { title: "Page copy", desc: "Final copy for each agreed page, with headings, body text and calls to action marked up for design." },
      { title: "SEO basics", desc: "Page titles, meta descriptions and headings written for the search terms agreed for each page." },
      { title: "Ad and email variants", desc: "Where in scope, two or three versions of headlines or subject lines to test." },
      { title: "Editable files", desc: "Copy delivered in Google Docs or your preferred format, yours to edit and reuse." },
      { title: "Notes for your team", desc: "Short guidance on tone and wording so future copy stays consistent." },
    ],
  },
  related: [
    { name: "Editorial Writing", path: "/services/content/editorial-writing", desc: "Articles and guides that answer your customers' questions and support SEO." },
    { name: "Brand Narrative", path: "/services/content/brand-narrative", desc: "The story and messaging your copy is built on." },
    { name: "Conversion Optimization", path: "/services/marketing/conversion-optimization", desc: "Testing pages and copy to turn more visitors into leads." },
  ],
  faqs: [
    { q: "Do you write copy for an existing website or only new ones?", a: "Both. We can rewrite the pages that matter most on your current site or write all the copy for a new one." },
    { q: "How do you learn enough about our business?", a: "We start with a short questionnaire and a call, then review your existing material, competitors and customer reviews. We ask follow-up questions as we write." },
    { q: "Is the copy written for SEO?", a: "Yes. Each page is written around the search terms agreed for it, with titles and meta descriptions, while still reading naturally for people." },
    { q: "How many revisions are included?", a: "Most projects include two review rounds per page or asset. We agree this in the proposal." },
    { q: "Who owns the copy?", a: "Once the project is paid, the final copy is yours to use and edit." },
  ],
  cta: {
    title: "Tell us what",
    accent: "you need written.",
    text: "Share the pages or campaigns you are working on and we will suggest where better copy would make the biggest difference.",
    action: "Discuss your copy",
  },
};

export default function CopywritingPage() {
  return <SubServicePage content={content} />;
}
