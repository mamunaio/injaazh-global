import WorkClient from "@/components/WorkClient";
import { Metadata } from "next";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Portfolio & Client Websites | INJAAZH",
  description: "Browse client websites, templates, design demos, and Injaazh products. Explore project screenshots and visit public sites.",
  alternates: {
    canonical: "https://injaazh.com/work",
  },
  openGraph: {
    title: "Portfolio & Client Websites | INJAAZH",
    description: "Browse client websites, templates, design demos, and Injaazh products. Explore project screenshots and visit public sites.",
    url: "https://injaazh.com/work",
    siteName: "INJAAZH",
    images: [
      {
        url: "https://injaazh.com/assets/tuss.png",
        alt: "INJAAZH Featured Work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Client Websites | INJAAZH",
    description: "Browse client websites, templates, design demos, and Injaazh products. Explore project screenshots and visit public sites.",
    images: ["https://injaazh.com/assets/tuss.png"],
  },
};

export default async function WorkPage() {
  await connection();
  return (
    <>
      {/* JSON-LD Schema for Portfolio / CollectionPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Portfolio & Client Websites",
            "description": "Browse client websites, templates, design demos, and Injaazh products. Explore project screenshots and visit public sites.",
            "url": "https://injaazh.com/work",
            "publisher": {
              "@type": "Organization",
              "name": "INJAAZH"
            }
          }),
        }}
      />
      <WorkClient />
    </>
  );
}
