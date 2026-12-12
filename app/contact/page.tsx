import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact INJAAZH | Start a Project, Audit, or Partnership",
  description:
    "Connect directly with senior architects and strategists at INJAAZH. Request a Next.js build, headless commerce storefront, UX audit, or technical SEO roadmap — replies within 6 business hours.",
  keywords: [
    "Contact INJAAZH",
    "Hire Next.js Architects",
    "Digital Product Studio Contact",
    "Technical SEO Audit Inquiry",
    "UI/UX Design Systems Agency",
    "Digital Transformation Consultancy",
  ],
  alternates: {
    canonical: "https://injaazh.com/contact",
  },
  openGraph: {
    title: "Contact INJAAZH | Start a Project, Audit, or Partnership",
    description:
      "Direct principal access with < 6 hour response SLA. Share your goals for Next.js engineering, UI/UX design systems, technical SEO, or digital strategy.",
    url: "https://injaazh.com/contact",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact INJAAZH Global Digital Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact INJAAZH | Start a Project, Audit, or Partnership",
    description:
      "Direct principal access with < 6 hour response SLA. Share your goals for Next.js engineering, UI/UX, SEO, or digital strategy.",
    images: ["https://injaazh.com/og-image.png"],
  },
};

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://injaazh.com/contact#webpage",
        url: "https://injaazh.com/contact",
        name: "Contact INJAAZH | Start a Project, Audit, or Partnership",
        description:
          "Connect directly with senior architects and strategists at INJAAZH for Next.js builds, UI/UX design systems, technical SEO, and digital strategy.",
        isPartOf: {
          "@id": "https://injaazh.com/#website",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://injaazh.com/#organization",
        name: "INJAAZH",
        url: "https://injaazh.com",
        logo: "https://injaazh.com/assets/logo.webp",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "hello@injaazh.com",
            areaServed: ["GB", "US", "CA", "AU", "AE", "SG", "Worldwide"],
            availableLanguage: ["English"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Hazi Akbar Ali Super Market, Abdul Hamid Road",
          addressLocality: "Pabna",
          postalCode: "6600",
          addressCountry: "BD",
        },
      },
      {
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
            name: "Contact",
            item: "https://injaazh.com/contact",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How fast will I hear back after submitting the contact form?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A principal engineer or strategist responds personally within 6 business hours (and always within 24 hours, including across US, UK, UAE, and APAC timezones). There are no automated SDR handoffs.",
            },
          },
          {
            "@type": "Question",
            name: "How quickly can we kick off a new project or audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Discovery and technical scoping start within 48 to 72 hours after aligning on goals and signing an NDA. Sprint 1 or a 10-day audit typically begins inside 5 business days.",
            },
          },
          {
            "@type": "Question",
            name: "What if we are not sure about the exact budget or scope yet?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Select 'Flexible / Needs Scope' and describe the business problem you want to solve. We will suggest practical options — often starting with a small, fixed-cost audit or architecture blueprint before committing to a full build.",
            },
          },
          {
            "@type": "Question",
            name: "Do you sign NDAs before reviewing codebases or internal documents?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We routinely sign mutual NDAs (yours or ours) before accessing repositories, GA4 properties, Figma workspaces, or internal roadmaps.",
            },
          },
          {
            "@type": "Question",
            name: "Who retains intellectual property and account ownership?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You retain 100% ownership of all source code, Figma design systems, content, ad accounts, and cloud infrastructure from day one — zero agency lock-in.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ContactClient />
    </>
  );
}
