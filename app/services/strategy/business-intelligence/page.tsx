import { LayoutDashboard, Plug, Ruler, FileBarChart } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "business-intelligence",
  name: "Business Intelligence",
  description:
    "Dashboards and reporting that bring your website, marketing and sales data into one place, so decisions are based on clear numbers.",
  parent: { name: "Strategy", path: "/services/strategy" },
  hero: {
    division: "STRATEGY // DATA & REPORTING",
    title: "Your numbers in",
    accentTitle: "one clear view.",
    action: "DISCUSS YOUR DATA",
    intro:
      "We connect data from your website, ads, CRM and sales tools into dashboards your team can understand, so you can see what is working without exporting spreadsheets every week.",
    diagram: {
      description: "Data from your tools is combined into dashboards and regular reports.",
      entry: "Sources",
      service: "Data",
      primary: "Charts",
      secondary: "Reports",
    },
  },
  features: {
    eyebrow: "What we build",
    title: "Reporting that answers",
    accent: "real questions.",
    intro: "We start from the decisions you need to make, then build the reports that support them.",
    items: [
      { title: "Dashboards", desc: "Looker Studio or Power BI dashboards for marketing, sales and operations.", icon: LayoutDashboard, color: "#6324FC" },
      { title: "Data connections", desc: "Bringing data together from Google Analytics, ad platforms, your CRM and spreadsheets.", icon: Plug, color: "#00E5FF" },
      { title: "KPI definitions", desc: "Agreeing what each number means so everyone reads reports the same way.", icon: Ruler, color: "#FF2D55" },
      { title: "Automated reports", desc: "Scheduled summaries sent to your inbox weekly or monthly.", icon: FileBarChart, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "Better reporting helps",
    accent: "when…",
    intro: "If preparing a report takes longer than reading it, it is time to automate.",
    items: [
      "Someone spends hours each week building reports by hand",
      "Different tools give different numbers for the same thing",
      "You cannot tell which marketing channel brings customers",
      "Leadership asks questions nobody can answer quickly",
      "Your data lives in many tools that do not talk to each other",
      "You have dashboards but nobody trusts or uses them",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "Questions first,",
    accent: "then dashboards.",
    steps: [
      { title: "Define questions", desc: "We agree the decisions and questions the reporting must support." },
      { title: "Audit the data", desc: "We check where your data lives, how reliable it is and what tracking is missing." },
      { title: "Connect and build", desc: "We connect the sources and build dashboards around your key numbers." },
      { title: "Train and maintain", desc: "We show your team how to use the dashboards and can maintain them over time." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "Reporting you",
    accent: "can trust.",
    items: [
      { title: "KPI guide", desc: "A short document defining each key number and where it comes from." },
      { title: "Data audit", desc: "Notes on gaps or errors in your tracking, with fixes." },
      { title: "Connected data sources", desc: "Your tools linked to the dashboard platform, refreshing automatically." },
      { title: "Dashboards", desc: "Clear dashboards for each team or audience, built on your accounts." },
      { title: "Scheduled reports", desc: "Regular email summaries for the people who need them." },
      { title: "Training session", desc: "A recorded walkthrough of how to read and filter the dashboards." },
    ],
  },
  related: [
    { name: "Digital Transformation", path: "/services/strategy/digital-transformation", desc: "Modernising the systems your data comes from." },
    { name: "PPC Campaigns", path: "/services/marketing/ppc-campaigns", desc: "Ad campaigns measured by cost per lead, not clicks." },
    { name: "Growth Automation", path: "/services/marketing/growth-automation", desc: "A CRM and lead flow that keeps your data clean." },
  ],
  faqs: [
    { q: "Which tools do you use for dashboards?", a: "Usually Google Looker Studio or Microsoft Power BI, depending on what your team already uses and the data sources involved." },
    { q: "Do we need a data warehouse?", a: "Not always. Many businesses can start with direct connections to their tools. We suggest a warehouse only when the data volume or number of sources needs one." },
    { q: "Who owns the dashboards and data?", a: "You do. We build everything in your accounts so access and data stay with you." },
    { q: "What if our tracking is wrong?", a: "That is common. We check tracking first and fix problems before building reports on top of it." },
    { q: "Can you maintain the dashboards after launch?", a: "Yes. We offer ongoing support to update reports when your tools or questions change." },
  ],
  cta: {
    title: "Get the numbers",
    accent: "you need, faster.",
    text: "Tell us which tools you use and the questions you struggle to answer. We will suggest a first dashboard to build.",
    action: "Discuss your data",
  },
};

export default function BusinessIntelligencePage() {
  return <SubServicePage content={content} />;
}
