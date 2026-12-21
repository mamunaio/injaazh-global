import { Compass, MessageSquareQuote, Users, Mic } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "brand-narrative",
  name: "Brand Narrative",
  description:
    "Brand story, positioning and messaging that explain who you help, how and why customers should choose you.",
  parent: { name: "Content", path: "/services/content" },
  hero: {
    division: "CONTENT // BRAND NARRATIVE",
    title: "A clear story about",
    accentTitle: "why you exist.",
    action: "DEFINE YOUR STORY",
    intro:
      "We help you put into words who you help, what makes you different and how you talk about it, so your website, sales material and team all tell the same story.",
    diagram: {
      description: "Positioning and brand story guide the messaging used on your website and in sales.",
      entry: "Audience",
      service: "Story",
      primary: "Website",
      secondary: "Sales",
    },
  },
  features: {
    eyebrow: "What we define",
    title: "The foundation",
    accent: "for all your content.",
    intro: "Before writing pages or ads, it helps to agree on what you stand for and how you say it.",
    items: [
      { title: "Positioning", desc: "Who you serve, the problem you solve and how you are different from the alternatives.", icon: Compass, color: "#6324FC" },
      { title: "Brand story", desc: "A short, honest story of why the business exists and what it believes.", icon: MessageSquareQuote, color: "#00E5FF" },
      { title: "Audience messages", desc: "Key messages for each customer group, with the proof that supports them.", icon: Users, color: "#FF2D55" },
      { title: "Voice and tone", desc: "How your brand sounds, with examples of what to say and what to avoid.", icon: Mic, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "A brand narrative helps",
    accent: "when…",
    intro: "If people struggle to explain what you do in one sentence, it is usually a messaging problem, not a design one.",
    items: [
      "You struggle to explain what makes you different",
      "Your website, deck and social pages say different things",
      "You are launching a new company, product or rebrand",
      "You are moving into a new market or customer group",
      "New team members describe the company in their own way",
      "You compete mainly on price and want to change that",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From conversations to",
    accent: "a written guide.",
    steps: [
      { title: "Listen", desc: "We interview founders, team members and, where possible, a few customers." },
      { title: "Research", desc: "We review competitors and how your market talks about the problem you solve." },
      { title: "Draft", desc: "We write the positioning, story and key messages and review them with you." },
      { title: "Hand over", desc: "We deliver a messaging guide and show your team how to use it." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A messaging guide",
    accent: "your team can use.",
    items: [
      { title: "Positioning statement", desc: "One clear paragraph on who you serve, what you offer and why you are different." },
      { title: "Brand story", desc: "Short and long versions for your website, pitch decks and profiles." },
      { title: "Message map", desc: "Key messages and proof points for each audience or service." },
      { title: "Voice guidelines", desc: "Tone, words to use and avoid, with before-and-after examples." },
      { title: "Taglines and one-liners", desc: "Options for a short description of your company, for bios and headers." },
      { title: "Website recommendations", desc: "Where the new messaging should appear first on your site." },
    ],
  },
  related: [
    { name: "Copywriting", path: "/services/content/copywriting", desc: "Turning your messaging into website and landing page copy." },
    { name: "Brand Identity", path: "/services/ui-ux-design/brand-identity", desc: "The visual identity that matches your story." },
    { name: "Editorial Writing", path: "/services/content/editorial-writing", desc: "Articles that bring your expertise and voice to search." },
  ],
  faqs: [
    { q: "What is the difference between a brand narrative and copywriting?", a: "The brand narrative defines what you say and how you sound. Copywriting applies it to specific pages, ads and emails. Many clients start with the narrative and then move to copy." },
    { q: "Do we need a brand narrative if we are a small business?", a: "A short version helps any business. It makes your website clearer and makes it easier to brief designers, writers and new staff." },
    { q: "How involved does our team need to be?", a: "We need a few hours of interviews and your feedback on drafts. We do the research and writing." },
    { q: "Can you work with our existing brand?", a: "Yes. We can keep what works and clarify or update the rest." },
    { q: "Who owns the final guide?", a: "Once paid, the messaging guide and all text are yours to use." },
  ],
  cta: {
    title: "Let's find the words",
    accent: "for your brand.",
    text: "Tell us about your business and who you serve. We will start with the questions that matter most for your story.",
    action: "Define your story",
  },
};

export default function BrandNarrativePage() {
  return <SubServicePage content={content} />;
}
