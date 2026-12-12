"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, CheckCircle2, Loader2, AlertCircle, ChevronDown, Search, X } from "lucide-react";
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
  const featuredPost = isFiltered ? undefined : matchingPosts[0];
  const gridPosts = matchingPosts.filter((post) => post.slug !== featuredPost?.slug);

  function articleHref(slug: string) {
    const archive = new URLSearchParams();
    if (tokens.length) archive.set("q", searchQuery);
    if (!isAll) archive.set("category", categoryValue(activeCategory));
    return `/insights/${slug}${archive.size ? `?from=${encodeURIComponent(archive.toString())}` : ""}`;
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg)] font-sans text-neutral-900 dark:text-white">
      <section aria-labelledby="insights-heading" className="relative isolate overflow-hidden border-b border-black/10 px-5 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-40 dark:border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_8%,rgb(99_36_252_/_0.17),transparent_58%),radial-gradient(ellipse_at_85%_95%,rgb(0_229_255_/_0.13),transparent_44%)]" />
        <div className="mx-auto grid max-w-[1400px] items-end gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#6324FC] dark:text-[#B49BFF]">
              <span aria-hidden="true" className="h-px w-8 bg-current" /> Injaazh Insights
            </p>
            <h1 id="insights-heading" className="font-heading text-[clamp(2.75rem,8vw,7rem)] leading-[0.94] tracking-[-0.065em]">
              Design, engineering <em className="block text-[#6324FC] dark:text-[#B49BFF]">&amp; strategy.</em>
            </h1>
          </div>
          <p className="max-w-md border-l border-[#6324FC]/60 pl-4 text-base leading-relaxed text-neutral-700 lg:pl-7 lg:text-lg dark:text-neutral-300">
            Articles on building websites and digital products, improving search visibility, and making better technical decisions.
          </p>
        </div>
      </section>

      <section aria-label="Insights toolbar" className="relative z-20 border-b border-black/10 bg-[var(--bg)] px-6 py-4 backdrop-blur-xl sm:py-5 lg:px-12 dark:border-white/10">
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
              <CardSpotlight elevation="subtle" className={`isolate grid items-center gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] ${insightCard}`}>
                <div className="relative z-20 order-2 min-w-0 p-5 sm:p-8 md:order-1 lg:p-10 xl:p-12">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6324FC]/35 bg-[#6324FC]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#6324FC] dark:text-[#00E5FF]">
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
                <div className="relative z-10 order-1 aspect-[16/9] min-w-0 self-stretch overflow-hidden bg-neutral-100 md:order-2 md:aspect-auto md:min-h-[19rem] dark:bg-[#111118]">
                  <Image
                    src={featuredPost.image}
                    alt=""
                    fill
                    preload
                    sizes="(min-width: 1496px) 750px, (min-width: 768px) 46vw, calc(100vw - 40px)"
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
        <section className="mx-auto max-w-[1496px] px-5 py-10 sm:px-6 sm:py-12 lg:px-12 xl:py-16" aria-label="Insight articles">
          <h2 className="mb-6 font-heading text-3xl tracking-tight sm:text-4xl">{isFiltered ? "Search results" : "Browse articles"}</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-8 xl:grid-cols-3">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                href={articleHref(post.slug)}
                aria-labelledby={`insight-title-${post.slug}`}
                className={`group/article block min-w-0 rounded-3xl ${insightFocus}`}
              >
                <CardSpotlight elevation="subtle" className={`flex h-full flex-col ${insightCard}`}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      sizes="(min-width: 1496px) 446px, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover/article:scale-105 motion-safe:group-focus-visible/article:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-white px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:border-white/10 dark:bg-[#111118] dark:text-neutral-100">
                      {post.category}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7">
                    <div className={`mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs ${insightText}`}>
                      <span className="inline-flex items-center gap-2"><Calendar aria-hidden="true" className="h-4 w-4 text-[#6324FC] dark:text-[#C7B5FF]" />{post.date}</span>
                      <span className="inline-flex items-center gap-2"><Clock aria-hidden="true" className="h-4 w-4 text-[#08788B] dark:text-[#00E5FF]" />{post.readTime}</span>
                    </div>
                    <h3 id={`insight-title-${post.slug}`} className={`mb-3 font-heading text-2xl leading-snug tracking-tight transition-colors group-hover/article:text-[#6324FC] group-focus-visible/article:text-[#6324FC] dark:group-hover/article:text-[#B49BFF] dark:group-focus-visible/article:text-[#B49BFF] ${insightTitle}`}>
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
          </div>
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

      <section aria-labelledby="insights-newsletter-title" className="mx-auto max-w-[1496px] px-5 pb-14 pt-4 sm:px-6 sm:pb-20 lg:px-12 space-y-8">
        {/* Dedicated Industry Guide Callout */}
        <Link
          href="/services/b2b-website-development"
          aria-labelledby="b2b-guide-title"
          className={`group block normal-case rounded-3xl ${insightFocus}`}
        >
          <CardSpotlight
            elevation="subtle"
            className={`p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${insightCard}`}
          >
            <div className="relative z-10 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6324FC]/35 bg-[#6324FC]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#6324FC] dark:text-[#00E5FF]">
                  Industry Guide
                </span>
                <span className={`font-mono text-xs uppercase tracking-wider ${insightText}`}>
                  U.S. Equipment Suppliers · B2B Web Architecture
                </span>
              </div>
              <h2
                id="b2b-guide-title"
                className={`font-heading normal-case text-2xl sm:text-3xl leading-tight tracking-tight transition-colors group-hover:text-[#6324FC] dark:group-hover:text-[#B49BFF] ${insightTitle}`}
              >
                B2B website development for U.S. equipment suppliers
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${insightText}`}>
                Searchable equipment catalogs, model-aware request-for-quote (RFQ) workflows, and technical SEO built for manufacturers, distributors, and dealers.
              </p>
            </div>

            <span className={`relative z-10 shrink-0 self-start lg:self-center ${insightPrimary}`}>
              Explore B2B Guide <ArrowRight aria-hidden="true" className={insightArrowMotion} />
            </span>
          </CardSpotlight>
        </Link>

        <div className="grid items-center gap-7 rounded-3xl border border-black/10 bg-[linear-gradient(135deg,rgb(99_36_252_/_0.09),transparent_70%)] p-5 sm:p-9 lg:grid-cols-2 lg:gap-12 lg:p-12 dark:border-white/10">
          <div>
            <h2 id="insights-newsletter-title" className="font-heading text-3xl leading-tight tracking-tight sm:text-5xl">
              Get new articles <em className="text-[#6324FC] dark:text-[#B49BFF]">by email.</em>
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-neutral-700 dark:text-neutral-300">
              Subscribe for Injaazh articles on web engineering, search, and digital strategy.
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
                placeholder="Email address"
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
                aria-label={newsletterStatus === "submitting" ? "Subscribing..." : "Subscribe to Insights"}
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
                I agree to receive the Insights newsletter and accept the{" "}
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
                <span>Subscription confirmed.</span>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
