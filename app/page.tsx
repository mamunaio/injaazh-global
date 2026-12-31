import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design & SEO for Small and Midsize Businesses | Injaazh",
  description: "Injaazh designs websites and online stores for small and midsize businesses. Explore our work in web design, development, and SEO, and request a quote.",
  alternates: {
    canonical: "https://injaazh.com",
  },
};

import dynamic from "next/dynamic";
import { getInsightCards } from "@/lib/insightsData";
import HeroSlider from "@/components/HeroSlider";
import HeroMarquee from "@/components/HeroMarquee";
import DigitalExperience from "@/components/DigitalExperience";
import FeaturedWork from "@/components/FeaturedWork";

// Below the fold components - Dynamic Import
const OurProcess = dynamic(() => import("@/components/OurProcess"), { 
  loading: () => <div className="h-96 w-full bg-[#060608]" />,
  ssr: true 
});
const WhyChoose = dynamic(() => import("@/components/WhyChoose"), { ssr: true });
const GlobalImpact = dynamic(() => import("@/components/GlobalImpact"), { ssr: true });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: true });
const FreelancerRecognition = dynamic(() => import("@/components/FreelancerRecognition"), { ssr: true });
const TeamPreview = dynamic(() => import("@/components/TeamPreview"), { ssr: true });
const LatestInsights = dynamic(() => import("@/components/LatestInsights"), { ssr: true });

// Newest article from each of the three most recent categories.
function latestInsightPosts() {
  const seen = new Set<string>();
  return getInsightCards()
    .filter((post) => !seen.has(post.category) && seen.add(post.category))
    .slice(0, 3);
}

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#060608]">
      {/* Above the fold - High priority */}
      <HeroSlider />
      <HeroMarquee />
      <DigitalExperience />
      <FeaturedWork />
      
      {/* Below the fold - Lazy loaded */}
      <OurProcess />
      <WhyChoose />
      <GlobalImpact />
      <Testimonials />
      <FreelancerRecognition />
      <TeamPreview />
      <LatestInsights posts={latestInsightPosts()} />
    </main>
  );
}
