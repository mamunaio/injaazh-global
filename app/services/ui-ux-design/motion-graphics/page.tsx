import MotionGraphicsClient from "@/components/services/MotionGraphicsClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Motion Graphics & UI Animation",
  serviceType: "UI Motion Design, Rive & Lottie Animation, Product Explainer Videos",
  description:
    "Purposeful UI micro-interactions, lightweight Rive and Lottie assets, logo motion systems, and clear product explainer videos engineered for 60fps playback and WCAG reduced-motion accessibility.",
  url: "https://injaazh.com/services/ui-ux-design/motion-graphics",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: "Worldwide",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/ui-ux-design/motion-graphics",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://injaazh.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://injaazh.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "UI/UX Design",
      item: "https://injaazh.com/services/ui-ux-design",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Motion Graphics",
      item: "https://injaazh.com/services/ui-ux-design/motion-graphics",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between UI motion and brand motion graphics?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UI motion lives inside your website or app — button feedback, panel transitions, scroll cues, and interactive Rive or Lottie assets that respond to user actions. Brand motion graphics are video-led assets like product explainers, launch reels, and logo stings built for marketing pages, decks, and social channels.",
      },
    },
    {
      "@type": "Question",
      name: "Will adding animations slow down our website or hurt Core Web Vitals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not when engineered properly. We avoid heavy full-screen video loops above the fold, animate only GPU-composited properties (transform and opacity), keep Rive and Lottie assets under tight kilobyte budgets, and reserve explicit container dimensions so Cumulative Layout Shift stays at 0.00.",
      },
    },
    {
      "@type": "Question",
      name: "How do animations behave on mobile devices and for reduced-motion users?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every web animation is tested on real mobile hardware and paired with prefers-reduced-motion rules. Users who opt out of motion see instant states or subtle opacity fades instead of sliding or parallax movement.",
      },
    },
    {
      "@type": "Question",
      name: "Can you animate our existing brand identity or product UI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. As long as you can share vector logos, Figma screens, or brand guidelines, we can build UI micro-interactions, product demos, and logo reveals that match what you already have.",
      },
    },
    {
      "@type": "Question",
      name: "What file formats and source assets do we own at handoff?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You receive 100% of the production exports and editable source files — including Rive (.riv), optimized Lottie (.json/.lottie), React/Framer Motion or CSS token snippets, compressed WebM/MP4 web loops, 4K masters, and organized After Effects (.aep) project files.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function MotionGraphicsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
      <MotionGraphicsClient />
    </>
  );
}
