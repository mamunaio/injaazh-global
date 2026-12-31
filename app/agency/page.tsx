import { Metadata } from "next";
import AgencyClient from "@/components/AgencyClient";
import { business, businessSameAs, postalAddressSchema } from "@/lib/business";

const title = "About Injaazh | Web Design, Development & SEO";
const description =
  "Meet the team behind Injaazh. Explore websites and online stores we’ve built for small and midsize businesses and see how to request a project quote.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Injaazh", "Small Business Web Design", "Web Development", "Ecommerce Websites", "SEO", "UI/UX Design"],
  alternates: {
    canonical: "https://injaazh.com/agency",
  },
  openGraph: {
    title,
    description,
    url: "https://injaazh.com/agency",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function AgencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Injaazh Global Digital Agency",
    "image": "https://injaazh.com/og-image.png",
    description,
    "url": "https://injaazh.com/agency",

    "priceRange": "$$$",
    "address": postalAddressSchema,
    "telephone": business.phone,
    "hasMap": business.mapsUrl,
    "areaServed": ["BD", "US", "GB", "AU", "CA", "AE"],
    "sameAs": businessSameAs,
    "offers": {
      "@type": "AggregateOffer",
      "itemOffered": [
        {
          "@type": "Service",
          "name": "Website Design & Development"
        },
        {
          "@type": "Service",
          "name": "Search Strategy & SEO"
        },
        {
          "@type": "Service",
          "name": "UI/UX Design"
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AgencyClient />
    </>
  );
}
