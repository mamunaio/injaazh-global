"use client";

import { industries } from "@/lib/industries.mjs";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle, MapPin, Phone, Mail } from "lucide-react";
import { useProjectModal } from "./ProjectModalContext";
import Link from "next/link";
import Image from "next/image";
import { business, businessAddressLine } from "@/lib/business";

export default function Footer() {
  const { openModal } = useProjectModal();

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterHoneypot, setNewsletterHoneypot] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = newsletterEmail.trim();

    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setNewsletterStatus("error");
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    if (!newsletterConsent) {
      setNewsletterStatus("error");
      setNewsletterError("Please confirm your consent to receive updates.");
      return;
    }

    setNewsletterStatus("submitting");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          consent: newsletterConsent,
          website_shield: newsletterHoneypot,
          source: "Global Footer",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setNewsletterStatus("error");
        setNewsletterError(data.error || "Failed to subscribe. Please try again.");
        return;
      }

      setNewsletterStatus("success");
      setNewsletterEmail("");
      setNewsletterConsent(false);
    } catch {
      setNewsletterStatus("error");
      setNewsletterError("Network error. Please check your connection and try again.");
    }
  };

  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "Agency", href: "/agency" },
        { label: "Our Work", href: "/work" },
        { label: "Insights", href: "/insights" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Web Development", href: "/services/web-dev" },
        { label: "UI/UX Design", href: "/services/ui-ux-design" },
        { label: "SEO", href: "/services/seo" },
        { label: "Marketing", href: "/services/marketing" },
        { label: "Content", href: "/services/content" },
        { label: "Strategy", href: "/services/strategy" },
      ],
    },
    {
      title: "Industries",
      links: industries.map(({ label, slug }) => ({ label, href: `/industries/${slug}` })),
    },
    {
      title: "Connect",
      links: [
        { label: "LinkedIn", href: business.social.linkedin },
        { label: "Facebook", href: business.social.facebook },
        { label: "Google", href: business.mapsUrl },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-700 text-primary relative overflow-hidden flex flex-col">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6324FC]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex-grow pt-16 md:pt-24">
        {/* 2. Existing Footer Content: Massive Cinematic CTA */}
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading  text-[#6324FC] tracking-[0.5em] text-[12px] capitalize mb-12 flex items-center gap-4"
          >
            <span className="w-12 h-[1px] bg-[#6324FC]" />
            WORK WITH US
          </motion.div>

          {/* এখানে flex ব্যবহার করা হয়েছে যাতে টেক্সট এবং বাটন পাশাপাশি থাকে */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-5xl md:text-7xl leading-[0.8] tracking-tighter capitalize select-none flex-1"
            >
              HAVE A PROJECT <br />
              <span className="stroke-text text-transparent italic opacity-80">
                IN MIND?
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <button
                onClick={() => openModal()}
                className="group relative p-[1.5px] rounded-full overflow-hidden flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.3)] isolate w-full md:w-auto"
              >
                {/* Centered square spinning infinitely to produce a perfect 360-degree rotating border */}
                <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden rounded-full">
                  <div className="w-[150%] aspect-square bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] animate-[spin_6s_linear_infinite] rounded-full" />
                </div>

                <div className="relative w-full h-full px-8 py-4 md:px-12 md:py-5 rounded-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-500 flex items-center justify-center gap-3 z-10">
                  {/* Flowing background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6324FC]/10 to-[#00E5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

                  {/* Bouncing/pulsating dot */}
                  <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_rgba(99,36,252,0.8)] animate-pulse shrink-0 relative z-10" />

                  <span className="relative z-10 flex items-center justify-center gap-4 font-heading md:text-xl tracking-[0.2em] text-primary uppercase text-center">
                    START A PROJECT
                    <ArrowRight aria-hidden="true" className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-[#6324FC] dark:group-hover:text-white" />
                  </span>
                </div>
              </button>
            </motion.div>
          </div>
        </div>

        {/* 2. Mega Navigation & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 lg:pb-16 border-b border-primary/10">
          {/* Newsletter Section */}
          <div className="col-span-1 lg:col-span-5 flex flex-col lg:pr-24">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-[1px] bg-[#6324FC]" />
              <span className="font-heading  text-[12px] tracking-[0.4em] text-[#6324FC] capitalize ">
                NEWSLETTER
              </span>
            </div>
            <Link
              href="/"
              aria-label="INJAAZH — Return to homepage"
              className="relative block h-12 w-36 mb-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] rounded-lg"
            >
              <Image
                src="/assets/logo.webp"
                alt="INJAAZH"
                fill
                className="object-contain dark:brightness-0 dark:invert transition-all duration-300 group-hover:opacity-80"
              />
            </Link>
            <p className="font-sans font-light text-primary/70 text-base leading-relaxed mb-8 max-w-md">
              Occasional, practical tips on websites, SEO and marketing. No
              spam, unsubscribe any time.
            </p>
            <form onSubmit={handleNewsletterSubmit} noValidate className="w-full max-w-md">
              {/* Honeypot field for bot protection */}
              <input
                type="text"
                name="website_shield"
                value={newsletterHoneypot}
                onChange={(e) => setNewsletterHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />

              <div className="relative group w-full">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  name="email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus === "error") setNewsletterStatus("idle");
                  }}
                  disabled={newsletterStatus === "submitting"}
                  placeholder="Your email"
                  aria-invalid={newsletterStatus === "error"}
                  aria-describedby={
                    newsletterStatus === "error"
                      ? "footer-newsletter-error"
                      : newsletterStatus === "success"
                      ? "footer-newsletter-success"
                      : undefined
                  }
                  className="w-full bg-primary/5 dark:bg-white/5 border border-primary/10 dark:border-white/10 rounded-xl px-6 py-5 pr-16 text-sm tracking-[0.2em] capitalize focus:outline-none focus:border-[#6324FC] focus:bg-primary/10 dark:focus:bg-white/10 transition-all placeholder:text-primary/30 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === "submitting"}
                  aria-label={newsletterStatus === "submitting" ? "Subscribing to newsletter..." : "Subscribe to newsletter"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[#6324FC] text-white rounded-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(99,36,252,0.3)] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer"
                >
                  {newsletterStatus === "submitting" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ArrowRight aria-hidden="true" className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Explicit Consent Checkbox & Privacy Policy Link */}
              <div className="mt-3 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="footer-newsletter-consent"
                  name="consent"
                  checked={newsletterConsent}
                  onChange={(e) => {
                    setNewsletterConsent(e.target.checked);
                    if (newsletterStatus === "error") setNewsletterStatus("idle");
                  }}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-primary/20 dark:border-white/20 bg-primary/5 dark:bg-white/5 text-[#6324FC] focus:ring-[#6324FC] focus:ring-offset-0 cursor-pointer accent-[#6324FC]"
                />
                <label
                  htmlFor="footer-newsletter-consent"
                  className="text-xs font-sans text-primary/60 dark:text-white/50 leading-relaxed cursor-pointer select-none"
                >
                  I agree to receive email updates and accept the{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline hover:text-[#6324FC] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Status Feedback Messages */}
              {newsletterStatus === "error" && newsletterError && (
                <div
                  id="footer-newsletter-error"
                  role="alert"
                  className="mt-3 flex items-center gap-2 text-xs text-rose-500 dark:text-rose-400"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{newsletterError}</span>
                </div>
              )}

              {newsletterStatus === "success" && (
                <div
                  id="footer-newsletter-success"
                  role="status"
                  className="mt-3 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thanks for subscribing.</span>
                </div>
              )}
            </form>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1 lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-6 lg:gap-8 lg:mt-0">
            {footerLinks.map((column, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="font-sans font-bold text-primary/95 dark:text-primary/90 tracking-wider capitalize">
                  {column.title}
                </div>
                <ul className="flex flex-col gap-3.5">
                  {column.links.map((link, lIdx) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <li key={lIdx}>
                        <Link
                          href={link.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          aria-label={isExternal ? `${link.label} (opens in a new tab)` : undefined}
                          className="group relative inline-flex items-center gap-1.5 font-sans text-base font-light text-primary/90 dark:text-primary/60 hover:text-[#6324FC] dark:hover:text-[#6324FC] transition-all duration-300 pl-0 hover:pl-4"
                        >
                          {/* Circle dot appearing on hover */}
                          <span className="absolute left-0 w-1.5 h-1.5 rounded-full bg-[#6324FC] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-[0_0_8px_rgba(99,36,252,0.8)]" />

                          <span className="relative transition-all duration-300">
                            {link.label}
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-primary/60 group-hover:text-[#6324FC]"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Existing Bottom Utility Row */}
        <div className="py-8 pb-14 md:pb-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-12">
          {/* Business contact details (same as Google Business Profile) */}
          <address className="not-italic flex flex-col sm:flex-row sm:flex-wrap items-start gap-x-8 gap-y-3 font-sans text-sm text-primary/70 text-left">
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 normal-case hover:text-[#6324FC] transition-colors"
            >
              <MapPin aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-[#6324FC]" />
              {businessAddressLine}
            </a>
            <a href={`tel:${business.phone}`} className="inline-flex items-center gap-2 normal-case hover:text-[#6324FC] transition-colors">
              <Phone aria-hidden="true" className="w-4 h-4 shrink-0 text-[#6324FC]" />
              {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2 normal-case hover:text-[#6324FC] transition-colors">
              <Mail aria-hidden="true" className="w-4 h-4 shrink-0 text-[#6324FC]" />
              {business.email}
            </a>
          </address>

          {/* Legal & Copyright */}
          <div className="flex flex-col lg:items-end gap-6">
            <div className="flex gap-8 font-heading text-[12px] tracking-widest text-primary/60 capitalize">
              <Link
                href="/privacy-policy"
                className="hover:text-[#6324FC] transition-colors"
              >
                PRIVACY
              </Link>
              <Link
                href="/terms"
                className="hover:text-[#6324FC] transition-colors"
              >
                TERMS
              </Link>
              <Link
                href="/cookies"
                className="hover:text-[#6324FC] transition-colors"
              >
                COOKIES
              </Link>
            </div>
            <p suppressHydrationWarning className="font-sans text-[14px] text-primary/40 tracking-wider">
              © {new Date().getFullYear()} INJAAZH. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative z-0 mx-auto w-[92%] md:w-[68%] max-w-[1500px] select-none -mt-4 md:-mt-10">
        <svg viewBox="0 0 1000 236" className="block w-full h-auto"
          onPointerMove={e => {
            if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const svg = e.currentTarget;
            const box = svg.getBoundingClientRect();
            const glow = svg.querySelector("radialGradient")!;
            glow.setAttribute("cx", String((e.clientX-box.left)*1000/box.width));
            glow.setAttribute("cy", String((e.clientY-box.top)*236/box.height));
            svg.querySelector<SVGUseElement>("use:last-child")!.style.opacity = "1";
          }}
          onPointerLeave={e => { e.currentTarget.querySelector<SVGUseElement>("use:last-child")!.style.opacity = "0"; }}>
          <defs>
            <linearGradient id="footer-brand-ink" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#8254ff" stopOpacity=".29"/>
              <stop offset="1" stopColor="#7356e8" stopOpacity=".055"/>
            </linearGradient>
            <radialGradient id="footer-brand-light" gradientUnits="userSpaceOnUse" r="190">
              <stop stopColor="#10dcfa" stopOpacity=".94"/>
              <stop offset=".5" stopColor="#7943ff" stopOpacity=".76"/>
              <stop offset="1" stopColor="#6324fc" stopOpacity="0"/>
            </radialGradient>
            <text id="footer-brand-name" x="500" y="184" textAnchor="middle" textLength="972" lengthAdjust="spacingAndGlyphs"
              style={{fontFamily:"var(--font-heading)",fontWeight:700,fontSize:228}}>INJAAZH</text>
          </defs>
          <use href="#footer-brand-name" fill="url(#footer-brand-ink)"/>
          <use href="#footer-brand-name" fill="url(#footer-brand-light)" style={{opacity:0,transition:"opacity 320ms ease"}}/>
        </svg>
      </div>
    </footer>
  );
}
