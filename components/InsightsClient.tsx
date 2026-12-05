"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Calendar, Clock, ArrowRight, CheckCircle2, Loader2, AlertCircle, ChevronDown, Search, X } from "lucide-react";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { CardSpotlight } from "@/components/ui/CardSpotlight";
import { insightAction, insightArrow, insightArrowMotion, insightCard, insightFocus, insightPrimary, insightText, insightTitle } from "@/components/ui/insightStyles";
import { InsightCardDTO } from "@/lib/insightsData";

const filtersChanged = "insights-filters-changed";

function subscribeToFilters(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(filtersChanged, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(filtersChanged, onChange);
  };
}

function getFilterSearch() {
  return window.location.search;
}

function categoryValue(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function updateFilters(filters: Partial<Record<"q" | "category", string>>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(filtersChanged));
}

interface InsightsClientProps {
  posts: readonly InsightCardDTO[];
  categories: readonly string[];
}

export default function InsightsClient({ posts, categories }: InsightsClientProps) {
  const nextParams = useSearchParams();
  const filterSearch = useSyncExternalStore(subscribeToFilters, getFilterSearch, () => nextParams.toString());
  const params = useMemo(() => new URLSearchParams(filterSearch), [filterSearch]);
  const searchInput = useRef<HTMLInputElement>(null);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const searchQuery = params.get("q") ?? "";
  const selectedCategory = categoryValue(params.get("category") ?? "");
  const activeCategory = categories.find((category) => categoryValue(category) === selectedCategory) ?? "All";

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
          source: "Editorial Insights",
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

  const isAll = activeCategory === "All";
  const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const isFiltered = !isAll || tokens.length > 0;
  const matchingPosts = posts.filter((post) => {
    const matchesCategory = isAll || post.category === activeCategory;
    const searchableText = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
    return matchesCategory && tokens.every((token) => searchableText.includes(token));
  });
  const featuredPost = tokens.length === 0 && (isAll || posts[0]?.category === activeCategory)
    ? posts[0]
    : undefined;
  const gridPosts = matchingPosts.filter((post) => post.slug !== featuredPost?.slug);

  function articleHref(slug: string) {
    const archive = new URLSearchParams();
    if (tokens.length) archive.set("q", searchQuery);
    if (!isAll) archive.set("category", categoryValue(activeCategory));
    return `/insights/${slug}${archive.size ? `?from=${encodeURIComponent(archive.toString())}` : ""}`;
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#F5F5F0] font-sans text-neutral-900 dark:bg-[#060608] dark:text-white">
      <div aria-hidden="true" className="pointer-events-none fixed left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[160px]" />

      <section aria-labelledby="insights-heading" className="relative z-10 border-b border-black/5 px-5 pb-8 pt-24 sm:px-6 sm:pb-12 sm:pt-32 lg:px-12 lg:pb-16 lg:pt-48 dark:border-white/5">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-700 sm:mb-6 sm:text-sm dark:text-neutral-300">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC]" />
            <span>Insights &amp; Strategy</span>
            <span aria-hidden="true">•</span>
            <span className="font-semibold text-[#6324FC] dark:text-[#00E5FF]">{posts.length} Articles</span>
          </div>
          <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
            <h1 id="insights-heading" className="min-w-0 font-heading text-[clamp(2rem,8vw,4rem)] md:text-6xl uppercase leading-[0.9] tracking-tighter text-neutral-900 [overflow-wrap:anywhere] lg:text-[clamp(4rem,6.8vw,7.5rem)] dark:text-white">
              Insights That <span className="block"><span className="mr-[0.08em] italic text-[#6324FC] dark:text-[#A889FF]">Drive</span>{" "}<span className="stroke-text">Growth.</span></span>
            </h1>
            <p className="max-w-md border-l-2 border-[#6324FC]/50 pl-4 text-sm leading-relaxed sm:text-base text-neutral-700 lg:pl-8 lg:text-lg dark:text-neutral-300">
              Explorations into the intersection of full-service digital strategy, engineering excellence, and global market dominance.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Insights toolbar" className="relative z-20 border-b border-black/10 bg-[#F5F5F0]/90 px-6 py-4 backdrop-blur-xl sm:py-5 lg:px-12 dark:border-white/10 dark:bg-[#060608]/90">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-between lg:gap-6">
          <div className="relative min-w-0 w-full sm:flex-1 xl:max-w-[17rem] xl:shrink-0" role="search" aria-label="Search Insights">
            <label htmlFor="insights-search" className="sr-only">Search articles</label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-600 dark:text-neutral-300" />
            <input
              ref={searchInput}
              id="insights-search"
              type="search"
              value={searchQuery}
              onChange={(event) => updateFilters({ q: event.target.value })}
              placeholder="Search articles"
              className="min-h-12 w-full rounded-full border border-black/10 bg-white py-2 pl-12 pr-14 text-base text-neutral-900 placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] [&::-webkit-search-cancel-button]:appearance-none dark:border-white/10 dark:bg-[#111118] dark:text-neutral-50 dark:placeholder:text-neutral-300 dark:focus-visible:outline-[#00E5FF]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => { updateFilters({ q: "" }); searchInput.current?.focus(); }}
                className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-[#6324FC] dark:text-neutral-300 dark:hover:bg-white/10 dark:focus-visible:outline-[#00E5FF]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            )}
          </div>
          <button
            type="button"
            aria-expanded={categoriesOpen}
            aria-controls="insight-categories"
            onClick={() => setCategoriesOpen((open) => !open)}
            className={`min-w-0 self-start text-left xl:hidden ${insightAction}`}
          >
            {activeCategory === "All" ? "Categories" : `Category: ${activeCategory}`}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 motion-safe:transition-transform ${categoriesOpen ? "rotate-180" : ""}`} />
          </button>
          <div id="insight-categories" role="group" aria-label="Filter articles by category" className={`min-w-0 flex-wrap gap-2 sm:basis-full xl:flex xl:basis-auto ${categoriesOpen ? "flex" : "hidden"}`}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => updateFilters({ category: cat === "All" ? "" : categoryValue(cat) })}
                className={activeCategory === cat ? insightPrimary : insightAction}
              >
                {cat}
              </button>
            ))}
          </div>
          </div>
          <div role="status">
            {isFiltered && <p className="mt-3 font-mono text-sm text-neutral-700 dark:text-neutral-300">{matchingPosts.length} {matchingPosts.length === 1 ? "article" : "articles"} found</p>}
          </div>
        </div>
      </section>

      {featuredPost && (
        <section aria-label="Featured article" className="relative z-10 border-b border-black/5 px-5 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-10 dark:border-white/5">
          <div className="mx-auto max-w-[1400px]">
            <Link href={articleHref(featuredPost.slug)} aria-labelledby="featured-insight-title" className={`group block rounded-3xl ${insightFocus}`}>
              <CardSpotlight elevation="subtle" className={`isolate grid items-center gap-4 p-4 sm:gap-6 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-10 lg:p-10 xl:grid-cols-2 xl:p-12 ${insightCard}`}>
                <div className="relative z-20 min-w-0">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6324FC]/35 bg-[#6324FC]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#6324FC] dark:text-[#00E5FF]">
                      <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                      Featured
                    </span>
                    <span className={`font-mono text-xs uppercase tracking-wider ${insightText}`}>{featuredPost.category}</span>
                  </div>
                  <h2 id="featured-insight-title" className={`mb-3 font-heading text-2xl leading-tight tracking-tight [overflow-wrap:anywhere] lg:text-3xl xl:text-5xl ${insightTitle}`}>
                    {featuredPost.title}
                  </h2>
                  <p className={`max-w-xl text-sm leading-relaxed lg:text-base ${insightText}`}>{featuredPost.excerpt}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5">
                    <span className={insightPrimary}>Read Article <ArrowRight aria-hidden="true" className={insightArrowMotion} /></span>
                    <span className={`inline-flex items-center gap-2 font-mono text-xs ${insightText}`}>
                      <Clock aria-hidden="true" className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
                <div className="relative z-10 aspect-[16/9] min-w-0 overflow-hidden rounded-2xl md:aspect-[16/10] border border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-[#111118]">
                  <Image
                    src={featuredPost.image}
                    alt=""
                    fill
                    sizes="(min-width: 1496px) 632px, (min-width: 768px) 46vw, calc(100vw - 72px)"
                    className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                  />
                </div>
              </CardSpotlight>
            </Link>
          </div>
        </section>
      )}

      {/* 3. Post Grid */}
      {gridPosts.length > 0 && (
        <section className="mx-auto grid max-w-[1496px] grid-cols-1 gap-5 px-5 py-8 sm:grid-cols-2 sm:px-6 sm:py-12 md:gap-8 lg:px-12 xl:grid-cols-3 xl:py-20" aria-label="Insight articles">
          {gridPosts.map((post) => (
            <Link
              key={post.slug}
              href={articleHref(post.slug)}
              aria-labelledby={`insight-title-${post.slug}`}
              className={`block min-w-0 rounded-3xl ${insightFocus}`}
            >
              <CardSpotlight elevation="subtle" className={`flex h-full flex-col ${insightCard}`}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 1496px) 446px, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent dark:from-[#0A0A0E]/90" />
                  <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-white px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:border-white/10 dark:bg-[#111118] dark:text-neutral-100">
                    {post.category}
                  </span>
                </div>

                <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7">
                  <div className={`mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs ${insightText}`}>
                    <span className="inline-flex items-center gap-2"><Calendar aria-hidden="true" className="h-4 w-4 text-[#6324FC] dark:text-[#C7B5FF]" />{post.date}</span>
                    <span className="inline-flex items-center gap-2"><Clock aria-hidden="true" className="h-4 w-4 text-[#08788B] dark:text-[#00E5FF]" />{post.readTime}</span>
                  </div>
                  <h3 id={`insight-title-${post.slug}`} className={`mb-3 font-heading text-2xl leading-snug tracking-tight transition-colors group-hover:text-[#6324FC] dark:group-hover:text-[#00E5FF] ${insightTitle}`}>
                    {post.title}
                  </h3>
                  <p className={`mb-6 flex-1 text-sm leading-relaxed ${insightText}`}>
                    {post.excerpt}
                  </p>
                  <div aria-hidden="true" className="flex items-center justify-between gap-3 border-t border-black/10 pt-4 font-mono text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:border-white/10 dark:text-neutral-200">
                    Read Article
                    <span className={insightArrow}>
                      <ArrowRight className={insightArrowMotion} />
                    </span>
                  </div>
                </div>
              </CardSpotlight>
            </Link>
          ))}
        </section>
      )}

      {/* Clean Non-Broken Empty State */}
      {!featuredPost && gridPosts.length === 0 && (
        <section className="px-6 lg:px-12 max-w-[1400px] mx-auto py-24 text-center">
          <div className="mx-auto max-w-md rounded-[2rem] border border-black/10 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-[#0A0A0E]">
            <p className="font-heading text-lg tracking-widest uppercase text-neutral-700 dark:text-white/50 mb-6">
              No articles match your search and category
            </p>
            <button
              type="button"
              onClick={() => {
                updateFilters({ q: "", category: "" });
                searchInput.current?.focus();
              }}
              className={insightPrimary}
            >
              Clear filters
            </button>
          </div>
        </section>
      )}

      {/* 4. Editorial Flagship Newsletter */}
      <section className="relative px-6 lg:px-12 max-w-[1400px] mx-auto py-16 md:py-24 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`group relative flex w-full flex-col items-stretch overflow-hidden lg:flex-row ${insightCard}`}
        >
          {/* Card Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent pointer-events-none" />

          {/* Left: Cinematic Image Side */}
          <div className="relative min-h-[240px] overflow-hidden border-b border-black/10 sm:min-h-[300px] lg:w-2/5 lg:border-b-0 lg:border-r dark:border-white/10">
            <Image
              src="/assets/nexus_esports.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover grayscale brightness-50 group-hover:scale-110 transition-transform duration-[4000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#060608]/80" />

            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-neutral-950/90 to-transparent p-6 sm:p-12">
              <div className="font-heading text-[12px] tracking-[0.5em] text-[#D9C8FF] capitalize mb-4">
                Core Signal
              </div>
              <h3 className="font-heading text-4xl capitalize tracking-tighter italic text-neutral-50">
                Join the Elite <br />
                Intelligence Squad.
              </h3>
            </div>
          </div>

          {/* Right: Content & Form Side */}
          <div className="relative z-10 flex flex-col justify-center space-y-8 p-6 sm:p-10 lg:w-3/5 lg:p-14">
            <div className="space-y-6">
              <h2 className="font-heading text-5xl md:text-7xl leading-[0.85] tracking-tighter capitalize ">
                NEVER MISS <br />
                <span className="text-[#6324FC] italic">A SIGNAL.</span>
              </h2>
              <p className="font-sans font-light text-xl text-neutral-700 dark:text-white/40 max-w-lg leading-relaxed">
                Weekly deep-dives into the technologies and strategies that
                drive{" "}
                <span className="font-medium text-neutral-900 dark:text-white">global market dominance.</span> No
                fluff, just intelligence.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} noValidate className="max-w-xl w-full">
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

              <div className="relative group/input w-full">
                <label htmlFor="insights-newsletter-email" className="sr-only">
                  Email address for insights newsletter
                </label>
                <input
                  id="insights-newsletter-email"
                  name="email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus === "error") setNewsletterStatus("idle");
                  }}
                  disabled={newsletterStatus === "submitting"}
                  placeholder="ENTER YOUR EMAIL"
                  aria-invalid={newsletterStatus === "error"}
                  aria-describedby={
                    newsletterStatus === "error"
                      ? "insights-newsletter-error"
                      : newsletterStatus === "success"
                      ? "insights-newsletter-success"
                      : undefined
                  }
                  className="w-full rounded-2xl border border-neutral-300 bg-neutral-50 py-6 pl-4 pr-20 font-heading text-base text-neutral-900 placeholder:text-neutral-600 focus:border-[#6324FC] focus:outline-none focus:ring-1 focus:ring-[#6324FC] disabled:opacity-50 sm:py-8 sm:pl-8 sm:text-2xl dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-neutral-400"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === "submitting"}
                  aria-label={newsletterStatus === "submitting" ? "Subscribing..." : "Subscribe to intelligence newsletter"}
                  className={`absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 !p-0 sm:h-14 sm:w-14 ${insightPrimary}`}
                >
                  {newsletterStatus === "submitting" ? (
                    <Loader2 className="w-6 h-6 text-neutral-50 animate-spin" />
                  ) : (
                    <ArrowRight className="w-6 h-6 text-neutral-50" />
                  )}
                </button>
              </div>

              {/* Explicit Consent Checkbox & Privacy Policy Link */}
              <div className="mt-4 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="insights-newsletter-consent"
                  name="consent"
                  checked={newsletterConsent}
                  onChange={(e) => {
                    setNewsletterConsent(e.target.checked);
                    if (newsletterStatus === "error") setNewsletterStatus("idle");
                  }}
                  className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5 text-[#6324FC] focus:ring-[#6324FC] focus:ring-offset-0 cursor-pointer accent-[#6324FC]"
                />
                <label
                  htmlFor="insights-newsletter-consent"
                  className="text-xs md:text-sm font-sans text-neutral-700 dark:text-white/50 leading-relaxed cursor-pointer select-none"
                >
                  I consent to receive weekly editorial intelligence and agree to the{" "}
                  <Link
                    href="/privacy-policy"
                    className="underline text-neutral-900 dark:text-white/80 hover:text-[#6324FC] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Status Feedback Messages */}
              {newsletterStatus === "error" && newsletterError && (
                <div
                  id="insights-newsletter-error"
                  role="alert"
                  className="mt-3 flex items-center gap-2 text-sm text-rose-700 dark:text-rose-400"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{newsletterError}</span>
                </div>
              )}

              {newsletterStatus === "success" && (
                <div
                  id="insights-newsletter-success"
                  role="status"
                  className="mt-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Welcome to the Collective. Subscription confirmed.</span>
                </div>
              )}
            </form>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-[#060608] bg-white/10 overflow-hidden relative grayscale"
                  >
                    <Image
                      src={
                        i === 1
                          ? "/assets/team_imtiaz.webp"
                          : i === 2
                            ? "/assets/team_ismail.webp"
                            : "/assets/team_shanto.webp"
                      }
                      alt=""
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="font-heading text-[12px] tracking-widest text-neutral-700 dark:text-white/40 capitalize ">
                Join a global network of digital architects
              </p>
            </div>
          </div>

          {/* Floating Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6324FC]/5 blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00E5FF]/5 blur-[80px] -z-10" />
        </motion.div>
      </section>

    </main>
  );
}
