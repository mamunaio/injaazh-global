import GrowthAutomationClient from "@/components/services/GrowthAutomationClient";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Growth Automation, CRM Ops & Lifecycle Email",
  serviceType: "Marketing Automation, CRM Integration, Lifecycle Email & Lead Routing",
  description:
    "Real-time lead capture and routing, HubSpot/Pipedrive CRM automation, behavior-triggered email and SMS sequences, and error-monitored workflows built inside your own accounts.",
  url: "https://injaazh.com/services/marketing/growth-automation",
  provider: {
    "@type": "Organization",
    name: "Injaazh",
    url: "https://injaazh.com",
  },
  areaServed: ["US", "UK", "CA", "AU", "Worldwide"],
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://injaazh.com/services/marketing/growth-automation",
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
      name: "Marketing",
      item: "https://injaazh.com/services/marketing",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Growth Automation",
      item: "https://injaazh.com/services/marketing/growth-automation",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which automation and CRM tools do you work with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build inside the tools you already use — including HubSpot, Pipedrive, Salesforce, Klaviyo, ActiveCampaign, Make, n8n, Zapier, Resend, and custom Next.js API webhooks.",
      },
    },
    {
      "@type": "Question",
      name: "Will automated emails feel robotic or hurt our brand reputation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. We write concise, behavior-triggered messages, authenticate your sending domain (SPF/DKIM/DMARC), and automatically pause sequences the moment a prospect replies or books.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if an API changes or a webhook fails?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every workflow includes retry queues and instant error notifications to Slack or email with the exact failed payload so leads are never silently dropped.",
      },
    },
    {
      "@type": "Question",
      name: "Can you clean up an existing messy HubSpot or Zapier setup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We audit legacy Zaps, remove duplicate contacts, standardize deal stages, and consolidate expensive multi-step tasks into cleaner, lower-cost workflows.",
      },
    },
    {
      "@type": "Question",
      name: "Do we own all workflows, scripts, and templates after handoff?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "100%. Everything is built inside your own accounts with visual flow diagrams and recorded walkthroughs.",
      },
    },
  ],
};

function safeJsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

export default function GrowthAutomationPage() {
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
      <GrowthAutomationClient />
    </>
  );
}
