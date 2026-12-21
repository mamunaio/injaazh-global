"use client";

import { Fingerprint, LayoutGrid, Sparkles, Users, Accessibility, Smartphone, FileCode2 } from "lucide-react";
import PillarPage, { type PillarContent } from "@/components/services/PillarPage";

const content: PillarContent = {
  path: "/services/ui-ux-design",
  name: "UI/UX Design",
  description:
    "Website and app design in Figma, from research and wireframes to design systems, brand identity and motion, with clean handoff to developers.",
  modalLabel: "UI/UX Design",
  hero: {
    eyebrow: "UI/UX Design",
    title: "Interfaces people",
    accentTitle: "find easy to use.",
    intro:
      "We design websites and apps in Figma, from research and wireframes to design systems and motion, and hand over files your developers can build from without guesswork.",
    pills: ["Figma design", "Design systems", "Brand identity", "Motion design", "Accessibility checks", "Developer handoff"],
    primaryLabel: "Request a design review",
  },
  services: {
    eyebrow: "What we design",
    title: "Three ways",
    accent: "we can help.",
    intro: "Good design makes your product easier to use and your brand easier to recognise.",
    items: [
      {
        name: "Brand Identity",
        path: "/services/ui-ux-design/brand-identity",
        desc: "Logos, colours, typography and guidelines for new brands and refreshes.",
        points: ["Logo suite and colour palette", "Typography and usage rules", "Brand guidelines your team can follow"],
        icon: Fingerprint,
        color: "#6324FC",
      },
      {
        name: "Design Systems",
        path: "/services/ui-ux-design/design-systems",
        desc: "Reusable components and design tokens that keep your product consistent as it grows.",
        points: ["Component library in Figma", "Design tokens for colour, type and spacing", "Documentation for designers and developers"],
        icon: LayoutGrid,
        color: "#00E5FF",
      },
      {
        name: "Motion Design",
        path: "/services/ui-ux-design/motion-graphics",
        desc: "Animation and interaction design that guides attention without slowing people down.",
        points: ["Micro-interactions and transitions", "Respects reduced-motion settings", "Specs developers can implement"],
        icon: Sparkles,
        color: "#FF2D55",
      },
    ],
  },
  approach: {
    eyebrow: "How we design",
    title: "What every design",
    accent: "is built on.",
    items: [
      { title: "User research", desc: "We start from what your users need to do, using analytics, interviews or reviews.", icon: Users, color: "#6324FC" },
      { title: "Accessibility", desc: "We check contrast, text size, focus states and keyboard use as we design.", icon: Accessibility, color: "#00E5FF" },
      { title: "Mobile first", desc: "Every screen is designed for phones as well as desktops.", icon: Smartphone, color: "#FF2D55" },
      { title: "Clean handoff", desc: "Organised Figma files with components, specs and notes for developers.", icon: FileCode2, color: "#00A86B" },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "From research",
    accent: "to handoff.",
    steps: [
      { title: "Research", desc: "We review your users, competitors and current product to find what to improve." },
      { title: "Wireframes", desc: "We map the structure and user flows before working on visual design." },
      { title: "Visual design", desc: "We design key screens and a component set, and refine them with your feedback." },
      { title: "Handoff", desc: "We deliver Figma files, specs and support while developers build." },
    ],
  },
  work: {
    eyebrow: "Recent work",
    title: "Interfaces",
    accent: "we have designed.",
    items: [
      { name: "Nexus Esports", slug: "nexus-esports", img: "/assets/nexus_esports.png", desc: "A dark, high-contrast website design for an esports team." },
      { name: "Incode", slug: "incode", img: "/assets/incode.png", desc: "A landing page design for a developer tools and cloud product." },
      { name: "Pawsome", slug: "pawsome", img: "/assets/pawsome.png", desc: "A playful e-commerce design for a pet care brand." },
    ],
  },
  tools: {
    eyebrow: "Tools",
    title: "The tools",
    accent: "we use.",
    groups: [
      { label: "Design", items: ["Figma", "FigJam", "Adobe Illustrator", "Adobe Photoshop"] },
      { label: "Motion & prototyping", items: ["Figma prototypes", "After Effects", "Lottie", "Framer Motion"] },
      { label: "Research & testing", items: ["Google Analytics", "Microsoft Clarity", "Hotjar", "Maze"] },
    ],
  },
  faqs: [
    { q: "Do you design only, or also build?", a: "Both. We can hand over Figma files to your developers, or our team can build the design for you." },
    { q: "How long does a design project take?", a: "A website design usually takes 2 to 6 weeks, depending on the number of pages and review rounds. Larger product designs are planned in stages." },
    { q: "Do you check accessibility?", a: "Yes. We check key accessibility points such as colour contrast, text size, focus states and labels while we design." },
    { q: "Can you work with our existing brand?", a: "Yes. We can design within your current brand guidelines or suggest updates if they are holding the design back." },
    { q: "Who owns the design files?", a: "You do. Once the project is paid, the Figma files and assets are yours. Fonts and stock images keep their own licences." },
  ],
  cta: {
    title: "Let's make your product",
    accent: "easier to use.",
    text: "Tell us about your website or app and what is not working. We will review it and suggest where design can help most.",
    action: "Request a design review",
  },
};

export default function UiUxDesignClient() {
  return <PillarPage content={content} />;
}
