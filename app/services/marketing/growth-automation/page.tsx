import { Workflow, MailCheck, Database, BellRing } from "lucide-react";
import SubServicePage, { type SubServiceContent } from "@/components/services/SubServicePage";

const content: SubServiceContent = {
  slug: "growth-automation",
  name: "Growth Automation",
  description:
    "Lead routing, CRM integration and automated email follow-up so every enquiry is captured and answered quickly.",
  parent: { name: "Marketing", path: "/services/marketing" },
  hero: {
    division: "MARKETING // AUTOMATION",
    title: "Never miss a lead",
    accentTitle: "again.",
    action: "AUTOMATE YOUR FOLLOW-UP",
    intro:
      "We connect your website forms, CRM and email tools so every lead is saved, the right person is notified straight away and follow-up emails go out without anyone having to remember.",
    diagram: {
      description: "Website forms send leads to your CRM, which triggers alerts and follow-up emails.",
      entry: "Forms",
      service: "CRM",
      primary: "Alerts",
      secondary: "Emails",
    },
  },
  features: {
    eyebrow: "What we automate",
    title: "Less manual work,",
    accent: "faster replies.",
    intro: "Most lost leads are not lost to competitors. They are lost to slow or forgotten follow-up.",
    items: [
      { title: "Lead capture and routing", desc: "Website, ad and chat leads saved in one place and sent to the right person.", icon: Workflow, color: "#6324FC" },
      { title: "Email sequences", desc: "Welcome, follow-up and reminder emails that go out automatically.", icon: MailCheck, color: "#00E5FF" },
      { title: "CRM setup", desc: "HubSpot, Zoho, Pipedrive or similar, set up with the stages and fields you actually use.", icon: Database, color: "#FF2D55" },
      { title: "Instant notifications", desc: "Email, SMS or Slack alerts so new leads get a reply while they are still interested.", icon: BellRing, color: "#00A86B" },
    ],
  },
  fit: {
    eyebrow: "Is this for you?",
    title: "Automation helps",
    accent: "when…",
    intro: "If leads live in inboxes and spreadsheets, some of them are being missed.",
    items: [
      "Leads arrive by email and sometimes get missed",
      "It takes hours or days to reply to a new enquiry",
      "Your team copies data between tools by hand",
      "You have a CRM but nobody keeps it up to date",
      "Past customers never hear from you again",
      "You cannot tell where your best leads come from",
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "Map it first,",
    accent: "then automate.",
    steps: [
      { title: "Map your process", desc: "We map how leads arrive today, who handles them and where they get stuck." },
      { title: "Design the flow", desc: "We agree which steps to automate and which tools to use, keeping your current tools where they work." },
      { title: "Build and test", desc: "We connect forms, CRM and email, then test every path with real examples." },
      { title: "Train and hand over", desc: "We show your team how it works and document it so it can be changed later." },
    ],
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A working system,",
    accent: "documented.",
    items: [
      { title: "Process map", desc: "A simple diagram of how leads move from first contact to customer." },
      { title: "Connected forms", desc: "Website and landing page forms sending data straight to your CRM." },
      { title: "CRM pipeline", desc: "Stages, fields and views set up to match how your team sells." },
      { title: "Email sequences", desc: "Follow-up emails written and scheduled, with clear stop rules." },
      { title: "Alerts and tasks", desc: "Notifications and reminders so no lead sits unanswered." },
      { title: "Documentation", desc: "A short guide to how everything is connected and how to change it." },
    ],
  },
  related: [
    { name: "PPC Campaigns", path: "/services/marketing/ppc-campaigns", desc: "Ads that bring the leads your automation follows up." },
    { name: "Conversion Optimization", path: "/services/marketing/conversion-optimization", desc: "Forms and pages that turn more visitors into leads." },
    { name: "Custom Web Apps", path: "/services/web-dev/custom-web-apps", desc: "Custom tools and integrations when off-the-shelf software is not enough." },
  ],
  faqs: [
    { q: "Which tools do you work with?", a: "Common CRMs and email tools such as HubSpot, Zoho, Pipedrive, Mailchimp and Brevo, plus connectors like Zapier or Make. Where needed we build custom integrations." },
    { q: "Do we need to buy new software?", a: "Not always. We first look at what you already pay for and only suggest new tools when they clearly help." },
    { q: "Will automated emails feel robotic?", a: "They do not have to. We write them in your voice, keep them short and stop sequences as soon as someone replies or books." },
    { q: "What about data privacy?", a: "We only collect the data you need, add consent where required and use your accounts so the data stays under your control." },
    { q: "Can our team change the automations later?", a: "Yes. We document every flow and show your team how to edit emails, stages and alerts." },
  ],
  cta: {
    title: "Stop losing leads",
    accent: "to slow follow-up.",
    text: "Tell us how leads reach you today. We will suggest the simplest setup that makes sure every one gets a reply.",
    action: "Automate your follow-up",
  },
};

export default function GrowthAutomationPage() {
  return <SubServicePage content={content} />;
}
