"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useProjectModal } from "./ProjectModalContext";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const [now, setNow] = useState(new Date());
  const [userRegion, setUserRegion] = useState("US");
  const [mounted, setMounted] = useState(false);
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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const interval = setInterval(() => setNow(new Date()), 1000);
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (
        tz.includes("London") ||
        tz.includes("Europe/GB") ||
        tz.includes("Europe/London")
      )
        setUserRegion("UK");
      else if (
        tz.includes("Sydney") ||
        tz.includes("Melbourne") ||
        tz.includes("Australia")
      )
        setUserRegion("AU");
      else if (tz.includes("Dubai") || tz.includes("Asia/Dubai"))
        setUserRegion("UAE");
      else if (tz.includes("Toronto") || tz.includes("Canada"))
        setUserRegion("CA");
      else if (
        tz.includes("New_York") ||
        tz.includes("America") ||
        tz.includes("US")
      )
        setUserRegion("US");
    } catch {
      console.log("Timezone detection failed");
    }
    return () => clearInterval(interval);
  }, []);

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
        { label: "Web Engineering", href: "/services/web-dev" },
        { label: "E-Commerce", href: "/services/web-dev/headless-commerce" },
        { label: "Performance SEO", href: "/services/seo" },
        { label: "Growth Strategy", href: "/services/marketing" },
        { label: "Brand Identity", href: "/services/content" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Instagram", href: "https://instagram.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Twitter / X", href: "https://twitter.com" },
        { label: "Awwwards", href: "https://awwwards.com" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-700 text-primary pt-16 md:pt-24 relative overflow-hidden flex flex-col justify-between min-h-screen">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6324FC]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00E5FF]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/assets/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 flex-grow">
        {/* 1. Massive Cinematic CTA */}
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading  text-[#6324FC] tracking-[0.5em] text-[12px] capitalize mb-12 flex items-center gap-4"
          >
            <span className="w-12 h-[1px] bg-[#6324FC]" />
            COLLABORATE WITH US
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
              LET&apos;S SCALE <br />
              <span className="stroke-text text-transparent italic opacity-80">
                WORLDWIDE.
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
                    <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-[#6324FC] dark:group-hover:text-white" />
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
                JOIN THE COLLECTIVE
              </span>
            </div>
            <div className="relative h-12 w-36 mb-6">
              <Image
                src="/assets/logo.webp"
                alt="INJAAZH"
                fill
                className="object-contain dark:brightness-0 dark:invert transition-all duration-300"
              />
            </div>
            <p className="font-sans font-light text-primary/70 text-base leading-relaxed mb-8 max-w-md">
              Receive our exclusive weekly breakdown of the engineering
              strategies and digital technologies shaping the future of global
              brands.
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
                  placeholder="EMAIL ADDRESS"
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
                    <ArrowRight className="w-5 h-5" />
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
                  I consent to receive weekly engineering updates and agree to the{" "}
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
                  <span>Welcome to the Collective. Subscription confirmed.</span>
                </div>
              )}
            </form>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1 lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-6 lg:gap-8 lg:mt-0">
            {footerLinks.map((column, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="font-sans  font-bold text-primary/95 dark:text-primary/90 tracking-wider capitalize ">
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
                          className="group relative inline-flex items-center gap-1.5 font-sans text-base font-light text-primary/90 dark:text-primary/60 hover:text-[#6324FC] dark:hover:text-[#6324FC] transition-all duration-300 pl-0 hover:pl-4"
                        >
                          {/* Circle dot appearing on hover */}
                          <span className="absolute left-0 w-1.5 h-1.5 rounded-full bg-[#6324FC] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-[0_0_8px_rgba(99,36,252,0.8)]" />

                          <span className="relative transition-all duration-300">
                            {link.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-primary/60 group-hover:text-[#6324FC]" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="pb-6 py-8 flex flex-col lg:flex-row justify-between items-center gap-12">
          {/* World Clocks */}
          <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
            {[
              { city: "NEW YORK", tz: "America/New_York", code: "US" },
              { city: "LONDON", tz: "Europe/London", code: "UK" },
              { city: "DUBAI", tz: "Asia/Dubai", code: "UAE" },
            ].map((loc, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="relative flex items-center justify-center w-2 h-2">
                  <div className="absolute w-full h-full rounded-full bg-[#6324FC] animate-ping opacity-70" />
                  <div className="relative w-1.5 h-1.5 rounded-full bg-[#6324FC]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading  text-[12px] tracking-[0.3em] capitalize text-primary/60 group-hover:text-[#6324FC] transition-colors">
                    {loc.city}
                  </span>
                  <span className="font-heading text-xl tracking-tight text-primary">
                    {mounted
                      ? now.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: loc.tz,
                        hour12: true,
                      })
                      : "--:--"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Legal & Copyright */}
          <div className="flex flex-col lg:items-end gap-6">
            <div className="flex gap-8 font-heading  text-[12px] tracking-widest text-primary/60 capitalize ">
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
            <p className="font-sans text-[14px] text-primary/40 tracking-wider">
              © {mounted ? now.getFullYear() : "2026"} Injaazh. All Rights
              Reserved.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Infinite Cinematic Marquee replaced with Futuristic Cybernetic Global Hub Grid Visual */}
      <div className="w-full relative h-[100px] lg:h-[250px] overflow-hidden border-t border-primary/5 flex items-center justify-center bg-black/5 dark:bg-white/[0.01]">
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,36,252,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,36,252,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Animated network nodes */}
        <svg
          className="w-full max-w-[1200px] h-full opacity-70 dark:opacity-90 z-10"
          viewBox="0 0 1200 250"
        >
          {/* Connection paths */}
          <motion.path
            d="M 200 130 Q 600 40 1000 130"
            fill="none"
            stroke="url(#neon-grad)"
            strokeWidth="2"
            strokeDasharray="8 6"
            animate={{ strokeDashoffset: [-100, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 200 130 Q 400 90 600 90 T 1000 130"
            fill="none"
            stroke="url(#cyan-grad)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            animate={{ strokeDashoffset: [0, 100] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="neon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6324FC" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6324FC" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Pulse rings and dots for Hubs */}
          {/* Hub 1 (New York - approx 200, 130) */}
          <g transform="translate(200, 130)">
            <circle r="3" fill="#6324FC" />
            <motion.circle
              r="12"
              fill="none"
              stroke="#6324FC"
              strokeWidth="1"
              animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            />
            <text
              y="-14"
              textAnchor="middle"
              className="font-heading  text-[12px] font-bold fill-primary tracking-[0.2em] capitalize "
            >
              NYC HUB
            </text>
            <text
              y="18"
              textAnchor="middle"
              className="font-heading  text-[7px] fill-primary/30 tracking-widest"
            >
              40.7128° N / 74.0060° W
            </text>
          </g>

          {/* Hub 2 (London - approx 600, 90) */}
          <g transform="translate(600, 90)">
            <circle r="3" fill="#A855F7" />
            <motion.circle
              r="12"
              fill="none"
              stroke="#A855F7"
              strokeWidth="1"
              animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.8,
              }}
            />
            <text
              y="-14"
              textAnchor="middle"
              className="font-heading  text-[12px] font-bold fill-primary tracking-[0.2em] capitalize "
            >
              LDN HUB
            </text>
            <text
              y="18"
              textAnchor="middle"
              className="font-heading  text-[7px] fill-primary/30 tracking-widest"
            >
              51.5074° N / 0.1278° W
            </text>
          </g>

          {/* Hub 3 (Dubai - approx 1000, 130) */}
          <g transform="translate(1000, 130)">
            <circle r="3" fill="#00E5FF" />
            <motion.circle
              r="12"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="1"
              animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeOut",
                delay: 1.6,
              }}
            />
            <text
              y="-14"
              textAnchor="middle"
              className="font-heading  text-[12px] font-bold fill-primary tracking-[0.2em] capitalize "
            >
              DXB HUB
            </text>
            <text
              y="18"
              textAnchor="middle"
              className="font-heading  text-[7px] fill-primary/30 tracking-widest"
            >
              25.2048° N / 55.2708° E
            </text>
          </g>
        </svg>

        {/* Center brand watermark behind nodes with letter wave float & infinite gradient shifts */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <h2 className="font-heading text-[14vw] tracking-[0.05em] leading-none capitalize font-bold flex">
            {["I", "N", "J", "A", "A", "Z", "H"].map((char, index) => (
              <motion.span
                key={index}
                animate={{ y: [-5, 5, -5] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.25,
                }}
                className="bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC] bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent opacity-[0.18] dark:opacity-[0.06]"
              >
                {char}
              </motion.span>
            ))}
          </h2>
        </div>
      </div>
    </footer>
  );
}
