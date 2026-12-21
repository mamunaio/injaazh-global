import { BookOpen, Search, ListChecks, RefreshCw } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "editorial-writing",
  name: "Editorial Writing",
  description:
    "Blog articles, guides and long-form content researched and written for your audience and the search terms they use.",
  parent: { name: "Content", path: "/services/content" },
  hero: {
    division: "CONTENT // EDITORIAL",
    title: "Articles your customers",
    accentTitle: "actually read.",
    action: "PLAN YOUR CONTENT",
    intro:
      "We research and write blog articles, guides and resource pages that answer your customers' real questions, help you show up in search and give your sales team something useful to share.",
    diagram: {
      description: "Keyword and customer research feed a content plan that produces articles and guides.",
      entry: "Research",
      service: "Articles",
      primary: "Search",
      secondary: "Sales",
    },
  },
  features: {
    eyebrow: "What we write",
    title: "Content with a",
    accent: "clear purpose.",
    intro: "Every article targets a question your customers ask and links to the page where they can take the next step.",
    items: [
      { title: "Blog articles", desc: "Regular articles on topics your customers search for, written in your brand's voice.", icon: BookOpen, color: "#6324FC" },
      { title: "SEO guides", desc: "In-depth guides built around a search topic, with clear headings and internal links.", icon: Search, color: "#00E5FF" },
      { title: "How-tos and checklists", desc: "Practical content that helps customers solve a problem and remember who helped them.", icon: ListChecks, color: "#FF2D55" },
      { title: "Content refreshes", desc: "Updating older articles that have lost traffic or no longer reflect your offer.", icon: RefreshCw, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "Editorial writing helps",
    accent: "when…",
    intro: "Content works best as a steady habit, not a one-off. It is a good fit if some of these sound familiar.",
    items: [
      "Your blog is empty or has not been updated in months",
      "Customers keep asking the same questions before they buy",
      "Competitors rank for topics you know better than they do",
      "You want more search traffic without paying for every click",
      "Your team knows the subject but has no time to write",
      "Old articles have lost traffic and need updating",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "A plan first,",
    accent: "then the writing.",
    steps: [
      { title: "Topic research", desc: "We look at what your customers search for, what competitors cover and where you can add something better." },
      { title: "Content plan", desc: "We agree a list of topics, target search terms and a publishing schedule with you." },
      { title: "Brief, write, edit", desc: "Each article gets a brief, a researched draft and an edit, with your expert review where needed." },
      { title: "Publish and track", desc: "We format and publish (or hand over) each article, then track how it performs in search." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "Content you can",
    accent: "publish today.",
    items: [
      { title: "Content plan", desc: "Topics, target search terms, search intent and a suggested order of publishing." },
      { title: "Article briefs", desc: "An outline for each piece: angle, headings, questions to answer and sources." },
      { title: "Finished articles", desc: "Edited articles with titles, meta descriptions and suggested internal links." },
      { title: "Images and formatting notes", desc: "Suggestions for images, tables or callouts so articles are easy to scan." },
      { title: "Publishing support", desc: "We can publish directly to your CMS or deliver files ready to paste." },
      { title: "Performance review", desc: "A periodic look at rankings and traffic to decide what to write or update next." },
    ],
  },
  related: [
    { name: "Copywriting", path: "/services/content/copywriting", desc: "Website and landing page copy that turns readers into leads." },
    { name: "Brand Narrative", path: "/services/content/brand-narrative", desc: "A clear brand voice for every article to follow." },
    { name: "Keyword Strategy", path: "/services/seo/keyword-strategy", desc: "Research into the search terms worth targeting." },
  ],
  faqs: [
    { q: "How many articles should we publish?", a: "It depends on your market and budget. A steady schedule, for example two to four articles a month, usually works better than publishing many at once and then stopping." },
    { q: "Do you use AI to write articles?", a: "We may use AI tools for research support, but every article is planned, written and edited by people, and checked for accuracy before it goes to you." },
    { q: "Can our experts be involved?", a: "Yes. For technical topics we can interview your team or send drafts for expert review, so the content reflects real experience." },
    { q: "How long until articles bring traffic?", a: "Search traffic usually builds over months, not weeks. We track each article and update the ones that need it." },
    { q: "Who owns the articles?", a: "Once paid, the articles are yours to publish, edit and reuse." },
  ],
  cta: {
    title: "Let's plan your",
    accent: "next articles.",
    text: "Tell us about your customers and the topics you know best. We will suggest a first set of articles worth writing.",
    action: "Plan your content",
  },
};

export default function EditorialWritingPage() {
  return <SubServicePage content={content} />;
}
