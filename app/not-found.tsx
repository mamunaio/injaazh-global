import type { Metadata } from "next";
import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found | INJAAZH",
  description: "The requested page could not be found on INJAAZH Global.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "404 - Page Not Found | INJAAZH",
    description: "The requested page could not be found on INJAAZH Global.",
  },
  twitter: {
    card: "summary",
    title: "404 - Page Not Found | INJAAZH",
    description: "The requested page could not be found on INJAAZH Global.",
  },
};

export default function NotFound() {
  return (
    <main className="w-full min-h-[70vh] flex items-center justify-center bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white px-6 py-24 selection:bg-[#6324FC] selection:text-white">
      <div className="max-w-xl mx-auto text-center">
        <span className="font-heading text-[#6324FC] tracking-[0.4em] text-xs uppercase mb-6 inline-block">
          Error 404 — Page Not Found
        </span>
        <h1 className="font-heading text-6xl md:text-8xl tracking-tight mb-6">
          404
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl mb-10 leading-relaxed">
          The digital architecture you are attempting to access does not exist or has been relocated to another endpoint.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6324FC] text-white font-medium hover:bg-[#521bd6] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 font-medium hover:border-[#6324FC] transition-colors"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
