"use client";

import { useState, useEffect, useRef, useMemo, useSyncExternalStore } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
  ExternalLink,
  Sparkles,
  Zap,
  Globe,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { catalogProjects, CatalogProject, getProjectStatus } from "@/lib/projectsData";
import { useCardSpotlight } from "./ui/CardSpotlight";

const filterCategories = [
  { label: "ALL", key: "ALL", value: "" },
  { label: "CLIENT SITES", key: "CLIENT WEBSITE", value: "clients" },
  { label: "TEMPLATES", key: "TEMPLATE", value: "templates" },
  { label: "WEB APPS & SAAS", key: "WEB APP", value: "apps" },
];

const ITEMS_PER_PAGE = 12;
const catalogChangeEvent = "work-catalog-change";
const mobilePaginationQuery = "(max-width: 639px)";

function subscribeToCatalogUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(catalogChangeEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(catalogChangeEvent, onChange);
  };
}

function getCatalogUrlSearch() {
  return window.location.search;
}

function subscribeToMobilePagination(onChange: () => void) {
  const media = window.matchMedia(mobilePaginationQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getMobilePagination() {
  return window.matchMedia(mobilePaginationQuery).matches;
}
const missingPreview = "/assets/work-preview-placeholder.webp";

// Helper function to accurately map projects into the 3 curated categories
function ProjectStatusBadge({ slug }: { slug: string }) {
  const status = getProjectStatus(slug);
  if (!status) return null;

  return (
    <span className="mt-1 inline-block max-w-full rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold leading-tight text-amber-900 dark:border-amber-500/40 dark:bg-amber-950 dark:text-amber-200">
      {status}
    </span>
  );
}

function getProjectCategoryGroup(project: CatalogProject): "CLIENT WEBSITE" | "TEMPLATE" | "WEB APP" {
  const cat = (project.category || "").toUpperCase();
  const idNum = parseInt(project.id, 10);

  // 1. Templates
  if (cat.includes("TEMPLATE")) {
    return "TEMPLATE";
  }

  // 2. Web Apps & SaaS (IDs 30-48 except templates, or categories containing software/SaaS/platform keywords)
  if (
    cat.includes("WEB APP") ||
    cat.includes("SAAS") ||
    cat.includes("SOFTWARE") ||
    cat.includes("ERP") ||
    cat.includes("CRM") ||
    cat.includes("FINTECH") ||
    cat.includes("DEVELOPER") ||
    cat.includes("API") ||
    cat.includes("OFFICE") ||
    cat.includes("PET") ||
    cat.includes("AUTOMOTIVE") ||
    (idNum >= 30 && idNum <= 48)
  ) {
    return "WEB APP";
  }

  // 3. Client Websites (IDs 01-20 and all client solutions)
  return "CLIENT WEBSITE";
}

/**
 * Predictable sliding-window pagination algorithm (WD-007-E)
 * Ensures bounded button row width across all page counts.
 */
export function getPageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 1) return [1];
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  // When totalPages > 5
  if (currentPage <= 3) {
    return [1, 2, 3, 4, "...", totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

/**
 * Compact mobile pagination window algorithm (WD-007-B)
 * Ensures all controls maintain minimum 44x44px touch targets
 * while guaranteeing the full row fits within 272px at 320px viewport.
 */
export function getMobilePageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 1) return [1];
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const page = Math.max(1, Math.min(currentPage, totalPages));

  if (page <= 2) {
    return [1, 2, "...", totalPages];
  }
  if (page >= totalPages - 1) {
    return [1, "...", totalPages - 1, totalPages];
  }
  return [1, "...", page, "...", totalPages];
}

interface WorkProjectGridCardProps {
  caseStudyHref: string;
  project: CatalogProject;
  idx: number;
  shouldReduceMotion: boolean | null;
  isHovered: boolean;
  isFocused: boolean;
  onHover: (id: string | null) => void;
  onFocus: (id: string | null) => void;
}

function WorkProjectGridCard({
  project,
  caseStudyHref,
  idx,
  shouldReduceMotion,
  isHovered,
  isFocused,
  onHover,
  onFocus,
}: WorkProjectGridCardProps) {
  const accent = project.accent || "#6324FC";

  const accentText = project.lightAccent ? `light-dark(${project.lightAccent}, ${accent})` : accent;
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(accent, { elevation: "subtle" });

  const isCardActive = isHovered || isFocused;
  const cleanTags = (project.tags || [])
    .filter(
      (tag) =>
        tag.toLowerCase() !== project.category.toLowerCase() &&
        tag.toLowerCase() !== project.client.toLowerCase()
    )
    .slice(0, 3);

  return (
    <motion.div
      layout
      key={project.id}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.05 : 0.4,
        delay: shouldReduceMotion ? 0 : idx * 0.03,
      }}
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={(e) => {
        handlers.onMouseEnter(e);
        onHover(project.id);
      }}
      onMouseLeave={() => {
        handlers.onMouseLeave();
        onHover(null);
      }}
      onFocus={() => onFocus(project.id)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          onFocus(null);
        }
      }}
      style={{
        ...hoverStyle,
        borderColor: isCardActive ? hoverStyle.borderColor || `${accent}80` : undefined,
        boxShadow: isCardActive
          ? hoverStyle.boxShadow || `0 20px 45px -15px ${accent}30`
          : undefined,
      }}
      className={`group relative flex flex-col rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl overflow-hidden shadow-lg dark:shadow-xl transition-all duration-500 focus-within:ring-2 focus-within:ring-[#6324FC]/50 ${
        shouldReduceMotion
          ? ""
          : "hover:-translate-y-1.5 focus-within:-translate-y-1.5"
      }`}
    >
      {/* Dynamic Cursor Spotlight, Ambient Glow & Corner Brackets */}
      <SpotlightOverlay className={isFocused ? "!opacity-100" : ""} />
      <AmbientGlow className={isFocused ? "!opacity-100" : ""} />
      <CornerBrackets className={isFocused ? "!opacity-100" : ""} />

      {/* Top Category Header Bar (WD-006-C) */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3 border-b border-black/5 dark:border-white/5 bg-neutral-50/80 dark:bg-[#08080E]/90 backdrop-blur-sm">
        <div className="inline-flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="font-mono text-[12px] tracking-wider text-neutral-600 dark:text-white/50 uppercase font-medium">
            {project.category}
          </span>
        </div>
        <span className="font-mono text-[12px] text-neutral-400 dark:text-white/30">
          {project.year}
        </span>
      </div>

      {/* Screenshot Preview (WD-006-B: Sibling to stretched link) */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-black/40 block">
        <Image
          src={project.img}
          alt={project.img === missingPreview ? "" : project.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1400px) 33vw, 414px"
          className={`${project.desktopCapture?.fit === "contain" ? "object-contain" : "object-cover object-top"} transition-transform duration-700 ${
            shouldReduceMotion || project.desktopCapture?.fit === "contain"
              ? ""
              : "group-hover:scale-105 group-focus-within:scale-105"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 dark:from-[#0D0D14] via-transparent to-transparent opacity-60" />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: accent }}
        />

        {/* Floating Client Badge */}
        <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-black/60 border border-black/10 dark:border-white/10 backdrop-blur-md font-mono text-[12px] text-neutral-800 dark:text-white shadow-sm pointer-events-none z-10">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span>{project.client}</span>
        </div>
      </div>

      {/* Body Content (WD-006-D: p-5 sm:p-6, space-y-4 sm:space-y-5) */}
      <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              className="font-heading text-2xl tracking-tight font-bold capitalize text-neutral-900 dark:text-white transition-colors duration-300"
              style={{
                color: isCardActive ? accentText : undefined,
              }}
            >
              {/* Stretched primary navigation anchor (WD-006-B) */}
              <Link
                href={caseStudyHref}
                className="focus:outline-none"
              >
                <span className="absolute inset-0 z-10" aria-hidden="true" />
                {project.title}
              </Link>
            </h3>
          </div>

          <ProjectStatusBadge slug={project.slug} />

          {/* Tag Pills (WD-006-C) */}
          {cleanTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3 relative z-10 pointer-events-none">
              {cleanTags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-0.5 rounded-md bg-neutral-100 dark:bg-white/[0.03] border border-black/5 dark:border-white/5 font-mono text-[12px] text-neutral-600 dark:text-white/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Links (WD-006-A & WD-006-B) */}
        <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5">
          <div
            className="inline-flex items-center gap-2 font-heading text-[14px] tracking-wider uppercase text-neutral-900 dark:text-white transition-colors duration-300 pointer-events-none"
            style={{
              color: isCardActive ? accentText : undefined,
            }}
            aria-hidden="true"
          >
            View Case Study
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300"
              style={{
                transform: (!shouldReduceMotion && isCardActive) ? "translateX(4px)" : "none",
              }}
            />
          </div>

          {project.link && !getProjectStatus(project.slug) && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.linkLabel ?? "Live Website"} for ${project.title} (opens in new tab)`}
              className="relative z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-neutral-100 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 text-neutral-600 dark:text-white/60 transition-colors shadow-sm flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2"
              style={{
                borderColor: isCardActive ? accent : undefined,
                color: isCardActive ? accentText : undefined,
              }}
              title={project.linkLabel ?? "Live Website"}
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function FlagshipSpotlightCard({ flagship, caseStudyHref }: { flagship: CatalogProject; caseStudyHref: string }) {
  const accent = flagship.accent || "#6324FC";
  const { handlers, hoverStyle, SpotlightOverlay, CornerBrackets, AmbientGlow } =
    useCardSpotlight(accent, { elevation: "subtle" });

  return (
    <div
      onMouseMove={handlers.onMouseMove}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      style={hoverStyle}
      className="relative rounded-3xl p-6 sm:p-10 md:p-12 bg-white dark:bg-[#0A0A10] dark:bg-gradient-to-br dark:from-[#12121D] dark:via-[#0A0A10] dark:to-[#07070A] border border-black/10 dark:border-white/10 backdrop-blur-2xl shadow-xl dark:shadow-2xl overflow-hidden group focus-within:border-black/30 dark:focus-within:border-white/30 transition-all duration-500"
    >
      {/* Dynamic Cursor Spotlight, Ambient Glow & Corner Brackets */}
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6324FC]/10 dark:bg-[#6324FC]/20 border border-[#6324FC]/30 dark:border-[#6324FC]/40 text-[#6324FC] dark:text-[#00E5FF] font-mono text-[14px] tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Featured Spotlight
            </div>
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase text-neutral-900 dark:text-white leading-none">
            {flagship.title}
          </h2>
          <ProjectStatusBadge slug={flagship.slug} />

          <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/70 text-base md:text-lg leading-relaxed">
            {flagship.spotlightDescription ?? `${flagship.category} project for ${flagship.client}.`}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {(flagship.tags || ["Next.js", "Enterprise", "High-Performance"]).map((t, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-[14px] font-mono text-neutral-700 dark:text-white/70"
              >
                #{t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href={caseStudyHref}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#6324FC] text-white font-heading text-[14px] tracking-[0.2em] uppercase hover:bg-[#783cfd] transition-all duration-300 shadow-[0_0_25px_rgba(99,36,252,0.5)]"
            >
              Read Full Case Study
              <ArrowRight className="w-4 h-4" />
            </Link>

            {flagship.link && !getProjectStatus(flagship.slug) && (
              <Link
                href={flagship.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${flagship.linkLabel ?? "Live Website"} for ${flagship.title} (opens in new tab)`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-neutral-100 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 text-neutral-800 dark:text-white/80 hover:text-neutral-950 dark:hover:text-white font-heading text-[14px] tracking-[0.2em] uppercase transition-all duration-300 shadow-sm"
              >
                {flagship.linkLabel ?? "Live Website"}
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Right Image Showcase */}
        <div className="lg:col-span-6">
          <Link href={caseStudyHref} aria-label={`Read the ${flagship.title} case study`} className="block relative aspect-[16/10] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl group/img">
            <Image
              src={flagship.img}
              alt={flagship.img === missingPreview ? "" : flagship.title}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1400px) 50vw, 580px"
              className={flagship.desktopCapture?.fit === "contain" ? "object-contain" : "object-cover motion-safe:group-hover/img:scale-105 motion-safe:group-focus-within/img:scale-105 transition-transform duration-700"}
              priority
            />
            {flagship.img === missingPreview && (
              <span className="absolute inset-0 grid place-items-center text-sm text-white/80">Preview unavailable</span>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[14px] font-mono text-white/80 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <span>{flagship.client}</span>
              <span className="text-[#00E5FF]">{flagship.year}</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function WorkClient() {
  const shouldReduceMotion = useReducedMotion();
  const nextSearchParams = useSearchParams();
  const catalogSearch = useSyncExternalStore(
    subscribeToCatalogUrl,
    getCatalogUrlSearch,
    () => nextSearchParams.toString(),
  );
  const searchParams = useMemo(() => new URLSearchParams(catalogSearch), [catalogSearch]);
  const activeFilter = filterCategories.find(category => category.value === searchParams.get("category"))?.key ?? "ALL";
  const searchQuery = searchParams.get("q") ?? "";
  const viewMode = searchParams.get("view") === "list" ? "list" : "grid";
  const pageParam = searchParams.get("page") ?? "1";
  const requestedPage = /^\d+$/.test(pageParam) ? Number(pageParam) : 1;
  const [hoveredProject, setHoveredProject] = useState<CatalogProject | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);
  const [hoveredListId, setHoveredListId] = useState<string | null>(null);
  const [focusedListId, setFocusedListId] = useState<string | null>(null);
  const isMobile = useSyncExternalStore(subscribeToMobilePagination, getMobilePagination, () => false);

  const headingRef = useRef<HTMLHeadingElement>(null);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts = {
      ALL: catalogProjects.length,
      "CLIENT WEBSITE": catalogProjects.filter(
        (p) => getProjectCategoryGroup(p) === "CLIENT WEBSITE"
      ).length,
      TEMPLATE: catalogProjects.filter(
        (p) => getProjectCategoryGroup(p) === "TEMPLATE"
      ).length,
      "WEB APP": catalogProjects.filter(
        (p) => getProjectCategoryGroup(p) === "WEB APP"
      ).length,
    };
    return counts;
  }, []);

  // Filter & Search Logic
  const filteredProjects = useMemo(() => {
    return catalogProjects.filter((project) => {
      // Category Match
      if (activeFilter !== "ALL") {
        const group = getProjectCategoryGroup(project);
        if (group !== activeFilter) return false;
      }

      // Search Query Match
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesClient = project.client.toLowerCase().includes(q);
        const matchesCategoryName = project.category.toLowerCase().includes(q);
        const matchesTags = project.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
        const matchesYear = project.year.toLowerCase().includes(q);
        return matchesTitle || matchesClient || matchesCategoryName || matchesTags || matchesYear;
      }

      return true;
    });
  }, [activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(totalPages, Math.max(1, requestedPage));
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  function updateCatalog(params: Partial<Record<"q" | "category" | "view" | "page", string>>) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(catalogChangeEvent));
  }

  function getCaseStudyHref(slug: string) {
    const archive = searchParams.toString();
    return `/work/${slug}${archive ? `?from=${encodeURIComponent(archive)}` : ""}`;
  }

  function getPageHref(page: number) {
    const query = new URLSearchParams(searchParams);
    if (page === 1) query.delete("page");
    else query.set("page", String(page));
    return query.size ? `/work?${query}` : "/work";
  }

  const handlePageChange = (event: import("react").MouseEvent<HTMLAnchorElement>, newPage: number) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (newPage < 1 || newPage > totalPages) return;
    updateCatalog({ page: newPage === 1 ? "" : String(newPage) });
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const flagship = filteredProjects.find(project => project.featured)
    ?? filteredProjects.find(project => project.link && !getProjectStatus(project.slug))
    ?? filteredProjects[0];

  // Mouse tracking for List View hover preview (using MotionValues to prevent React re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 160, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 160, mass: 0.5 });

  const velocity = useMotionValue(0);
  const lastX = useRef(0);

  useEffect(() => {
    // Only attach mouse tracking when in List View on desktop
    if (viewMode !== "list") return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const currentVelocity = e.clientX - lastX.current;
      velocity.set(currentVelocity);
      lastX.current = e.clientX;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [viewMode, mouseX, mouseY, velocity]);

  const rawSkew = useTransform(velocity, (v) => {
    const skewed = v * 0.12;
    return Math.max(Math.min(skewed, 12), -12);
  });
  const skew = shouldReduceMotion ? 0 : rawSkew;

  return (
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative overflow-x-clip selection:bg-[#6324FC] selection:text-white">
      {/* Dynamic Background Ambience */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[160px] rounded-full pointer-events-none z-0" />

      {/* ─────────────────────────────────────────────────────────────
          1. DYNAMIC AGENCY HEADER
      ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-36 md:pt-48 pb-16 px-6 lg:px-12 border-b border-black/5 dark:border-white/5 z-10">
        <div className="max-w-[1400px] mx-auto">

          {/* Top Badge */}
          <div className="flex items-center gap-3 font-mono text-[14px] tracking-[0.4em] uppercase text-neutral-500 dark:text-white/50 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
            <span>PORTFOLIO & CASE STUDIES</span>
            <span className="text-neutral-300 dark:text-white/20">•</span>
            <span className="text-[#6324FC] dark:text-[#00E5FF] font-semibold">{catalogProjects.length} CURATED WORKS</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1 ref={headingRef} tabIndex={-1} className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tighter uppercase text-neutral-900 dark:text-white">
              CRAFTED FOR <br />
              <span className="text-[#6324FC] italic">IMPACT.</span>{" "}
              <span className="stroke-text text-transparent">SCALE.</span>
            </h1>

            <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/30 lg:pl-8 space-y-4">
              <p className="font-sans font-light text-neutral-600 dark:text-white/60 text-base md:text-lg leading-relaxed">
                From high-frequency digital marketplaces to enterprise logistics engines and multi-tenant SaaS. Explore how we transform ambitious visions into revenue-generating digital realities.
              </p>
              <div className="flex items-center gap-6 font-mono text-[14px] text-neutral-500 dark:text-white/40">
                <span className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#00E5FF]" /> Sub-Second Edge
                </span>
                <span className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#6324FC]" /> Global CDN
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. FEATURED PROJECT FOR THE CURRENT CATEGORY
      ───────────────────────────────────────────────────────────── */}
      {flagship && currentPage === 1 && searchQuery === "" && (
        <section className="py-12 px-6 lg:px-12 border-b border-black/5 dark:border-white/5 relative z-10">
          <div className="max-w-[1400px] mx-auto">
            <FlagshipSpotlightCard flagship={flagship} caseStudyHref={getCaseStudyHref(flagship.slug)} />
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. CONTROLS TOOLBAR (CATEGORIES + SEARCH + VIEW TOGGLE)
      ───────────────────────────────────────────────────────────── */}
      <section className="sticky top-20 z-40 bg-[#F5F5F0]/90 dark:bg-[#060608]/90 backdrop-blur-2xl py-4 md:py-6 border-b border-black/10 dark:border-white/10 transition-all">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-6">

          {/* Category Filter Pills with Item Counts (Horizontal Touch Scroll on Mobile, Wrapped on Desktop) */}
          <div
            className="flex w-full flex-wrap items-center gap-2 py-1 sm:gap-2.5 md:w-auto"
            role="group"
            aria-label="Filter projects by category"
            tabIndex={0}
          >
            {filterCategories.map((cat) => {
              const count = categoryCounts[cat.key as keyof typeof categoryCounts] || 0;
              const isActive = activeFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => updateCatalog({ category: cat.value, page: "" })}
                  aria-pressed={isActive}
                  className={`shrink-0 flex items-center gap-2 font-mono text-[13px] sm:text-[14px] tracking-wider px-3.5 sm:px-4 py-2 min-h-11 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${isActive
                    ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.4)]"
                    : "bg-white dark:bg-white/[0.02] text-neutral-600 dark:text-white/50 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-900 dark:hover:text-white shadow-sm"
                    }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-white/40"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input & Layout View Mode Switcher */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">

            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <label htmlFor="work-search-input" className="sr-only">
                Search projects or tags
              </label>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/40" />
              <input
                id="work-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => updateCatalog({ q: e.target.value, page: "" })}
                placeholder="Search projects or tags..."
                className="w-full pl-10 pr-9 py-2 bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/10 rounded-full text-[14px] font-mono text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/30 focus:outline-none focus:border-[#6324FC] transition-colors shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateCatalog({ q: "", page: "" })}
                  aria-label="Clear search input"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 dark:text-white/40 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Grid ↔ List View Switcher */}
            <div className="flex items-center bg-white dark:bg-white/[0.03] p-1 rounded-full border border-black/10 dark:border-white/10 shadow-sm" role="group" aria-label="View layout options">
              <button
                onClick={() => updateCatalog({ view: "" })}
                aria-pressed={viewMode === "grid"}
                className={`p-2 rounded-full transition-all cursor-pointer ${viewMode === "grid"
                  ? "bg-[#6324FC] text-white shadow-[0_0_15px_rgba(99,36,252,0.5)]"
                  : "text-neutral-400 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                title="Grid View"
                aria-label="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => updateCatalog({ view: "list" })}
                aria-pressed={viewMode === "list"}
                className={`p-2 rounded-full transition-all cursor-pointer ${viewMode === "list"
                  ? "bg-[#6324FC] text-white shadow-[0_0_15px_rgba(99,36,252,0.5)]"
                  : "text-neutral-400 dark:text-white/40 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                title="List View"
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. MAIN PORTFOLIO DISPLAY (GRID OR LIST)
      ───────────────────────────────────────────────────────────── */}
      <section className="w-full py-16 px-6 lg:px-12 relative z-10">
        <div className="max-w-[1400px] mx-auto">

          {/* Search/Empty State */}
          {filteredProjects.length === 0 && (
            <div className="py-24 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-white/[0.03] border border-black/10 dark:border-white/10 flex items-center justify-center mx-auto text-neutral-400 dark:text-white/40 shadow-sm">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl text-neutral-900 dark:text-white uppercase">No Projects Found</h3>
              <p className="font-sans text-sm text-neutral-500 dark:text-white/40 max-w-sm mx-auto">
                No matching portfolio items for &quot;{searchQuery}&quot;. Try a different keyword or reset filters.
              </p>
              <button
                onClick={() => updateCatalog({ q: "", category: "", page: "" })}
                className="px-6 py-2.5 rounded-full bg-[#6324FC] text-white font-mono text-[14px] uppercase tracking-wider hover:bg-[#783cfd] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* ──────────────────────────
              VIEW MODE: GRID VIEW
          ────────────────────────── */}
          {viewMode === "grid" && filteredProjects.length > 0 && (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {paginatedProjects.map((project, idx) => (
                <WorkProjectGridCard
                  key={project.id}
                  project={project}
                  caseStudyHref={getCaseStudyHref(project.slug)}
                  idx={idx}
                  shouldReduceMotion={shouldReduceMotion}
                  isHovered={hoveredCardId === project.id}
                  isFocused={focusedCardId === project.id}
                  onHover={setHoveredCardId}
                  onFocus={setFocusedCardId}
                />
              ))}
            </motion.div>
          )}

          {/* ──────────────────────────
              VIEW MODE: LIST VIEW
          ────────────────────────── */}
          {viewMode === "list" && filteredProjects.length > 0 && (
            <div className="flex flex-col w-full border-t border-black/10 dark:border-white/10">
              {paginatedProjects.map((project) => {
                const accent = project.accent || "#6324FC";

                const accentText = project.lightAccent ? `light-dark(${project.lightAccent}, ${accent})` : accent;
                const isHovered = hoveredListId === project.id;
                const isFocused = focusedListId === project.id;
                const isListRowActive = isHovered || isFocused;
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setHoveredListId(project.id);
                    }}
                    onMouseLeave={() => {
                      setHoveredProject(null);
                      setHoveredListId(null);
                    }}
                    onFocus={() => {
                      setFocusedListId(project.id);
                    }}
                    onBlur={() => {
                      setFocusedListId(null);
                    }}
                    style={{
                      borderColor: isListRowActive ? `${accent}60` : undefined,
                    }}
                    className="group flex w-full flex-col gap-3 border-b border-black/10 py-6 transition-colors duration-300 dark:border-white/10 sm:py-8 lg:flex-row lg:items-center lg:gap-5"
                  >
                    <Link href={getCaseStudyHref(project.slug)} className="flex min-w-0 flex-1 flex-col items-start justify-between gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:flex-row xl:items-center">
                      {/* Left: ID + Inline Thumbnail (Mobile & Tablet) + Title */}
                      <div className="flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 w-full xl:w-auto">
                        <span
                          className="font-mono text-sm text-neutral-400 dark:text-white/30 transition-colors shrink-0"
                          style={{
                            color: isListRowActive ? accentText : undefined,
                          }}
                        >
                          {project.id}
                        </span>

                        {/* Inline Thumbnail for Mobile & Tablet (hidden on desktop lg: where floating preview is active) */}
                        <div className="lg:hidden relative w-16 h-12 sm:w-20 sm:h-14 md:w-24 md:h-16 rounded-xl overflow-hidden shrink-0 border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-white/[0.03] shadow-sm">
                          <Image
                            src={project.img}
                            alt=""
                            fill
                            sizes="(max-width: 639px) 64px, (max-width: 767px) 80px, (max-width: 1023px) 96px, 1px"
                            className={project.desktopCapture?.fit === "contain" ? "object-contain" : "object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"}
                          />
                        </div>

                        <div className="space-y-1 min-w-0 flex-1">
                          <h3
                            className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tighter uppercase text-neutral-900 dark:text-white transition-colors duration-300 [overflow-wrap:anywhere]"
                            style={{
                              color: isListRowActive ? accentText : undefined,
                            }}
                          >
                            {project.title}
                          </h3>
                          <ProjectStatusBadge slug={project.slug} />
                          <div className="font-mono text-[13px] sm:text-[14px] text-neutral-500 dark:text-white/40 xl:hidden">
                            {project.category} • {project.client}
                          </div>
                        </div>
                      </div>

                      {/* Right: Meta Info & Circle CTA with Project Accent Color */}
                      <div className="hidden shrink-0 xl:flex items-center gap-5 font-mono text-[14px] tracking-wider">
                        <span className="text-neutral-600 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white group-focus:text-neutral-900 dark:group-focus:text-white transition-colors w-32 text-right">
                          {project.category}
                        </span>
                        <span className="text-neutral-500 dark:text-white/40 group-hover:text-neutral-900 dark:group-hover:text-white group-focus:text-neutral-900 dark:group-focus:text-white transition-colors w-24 text-right">
                          {project.client}
                        </span>
                        <span className="text-neutral-400 dark:text-white/30">{project.year}</span>

                        <div
                          className="w-12 h-12 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center transition-all duration-300 shadow-sm"
                          style={{
                            backgroundColor: isListRowActive ? accent : undefined,
                            borderColor: isListRowActive ? accent : undefined,
                          }}
                        >
                          <ArrowUpRight
                            className="w-4 h-4 text-neutral-600 dark:text-white/60 transition-transform"
                            style={{
                              color: isListRowActive ? project.accentForeground ?? "#ffffff" : undefined,
                              transform: (!shouldReduceMotion && isListRowActive) ? "translate(2px, -2px)" : "none",
                            }}
                          />
                        </div>
                      </div>
                    </Link>
                    {project.link && !getProjectStatus(project.slug) && (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.linkLabel ?? "Live Website"} for ${project.title} (opens in new tab)`}
                        className="inline-flex min-h-11 max-w-full items-center gap-2 self-start rounded-full border border-black/10 px-4 py-2 font-mono text-sm text-neutral-700 transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:border-white/10 dark:text-white/80 dark:hover:text-white lg:shrink-0 lg:self-center"
                      >
                        {project.linkLabel ?? "Live Website"}
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              PAGINATION CONTROLS
          ───────────────────────────────────────────────────────────── */}
          {filteredProjects.length > ITEMS_PER_PAGE && (
            <nav
              aria-label="Pagination Navigation"
              className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6"
            >

              {/* Range Counter */}
              <div className="font-mono text-sm text-neutral-500 dark:text-white/40" aria-live="polite">
                Showing{" "}
                <span className="text-neutral-900 dark:text-white font-medium">
                  {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                –{" "}
                <span className="text-neutral-900 dark:text-white font-medium">
                  {Math.min(currentPage * ITEMS_PER_PAGE, filteredProjects.length)}
                </span>{" "}
                of{" "}
                <span className="text-neutral-900 dark:text-white font-medium">
                  {filteredProjects.length}
                </span>{" "}
                Works
              </div>

              {/* Numbered Page Buttons & Prev/Next (WD-007-A, WD-007-B, WD-007-C, WD-007-D, WD-007-E) */}
              <div className="flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-1">
                {/* Previous Button */}
                <a
                  href={currentPage === 1 ? undefined : getPageHref(currentPage - 1)}
                  onClick={(event) => handlePageChange(event, currentPage - 1)}
                  aria-disabled={currentPage === 1 || undefined}
                  className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl border transition-all flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2 ${
                    currentPage === 1
                      ? "opacity-30 cursor-not-allowed border-black/5 dark:border-white/5 text-neutral-400"
                      : "cursor-pointer bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-800 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] shadow-sm"
                  }`}
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </a>

                {/* Page Number Pills & Scalable Windowing Ellipses (WD-007-B, WD-007-E) */}
                {(isMobile
                  ? getMobilePageNumbers(currentPage, totalPages)
                  : getPageNumbers(currentPage, totalPages)
                ).map((item, pIdx) => {
                  if (typeof item === "string") {
                    return (
                      <span
                        key={`ellipsis-${pIdx}`}
                        className="w-5 sm:w-8 h-11 flex items-center justify-center font-mono text-neutral-400 dark:text-white/30 text-sm select-none shrink-0"
                        aria-hidden="true"
                      >
                        ...
                      </span>
                    );
                  }

                  const pageNum = item;
                  const isActive = currentPage === pageNum;
                  return (
                    <a
                      key={pageNum}
                      href={getPageHref(pageNum)}
                      onClick={(event) => handlePageChange(event, pageNum)}
                      aria-label={`Page ${pageNum}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`min-w-[44px] h-11 px-3 sm:px-3.5 rounded-2xl font-mono text-[14px] font-semibold transition-all cursor-pointer border flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2 ${
                        isActive
                          ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.4)]"
                          : "bg-white dark:bg-white/[0.03] text-neutral-700 dark:text-white/70 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-950 dark:hover:text-white shadow-sm"
                      }`}
                    >
                      {pageNum < 10 ? `0${pageNum}` : pageNum}
                    </a>
                  );
                })}

                {/* Next Button */}
                <a
                  href={currentPage === totalPages ? undefined : getPageHref(currentPage + 1)}
                  onClick={(event) => handlePageChange(event, currentPage + 1)}
                  aria-disabled={currentPage === totalPages || undefined}
                  className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl border transition-all flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2 ${
                    currentPage === totalPages
                      ? "opacity-30 cursor-not-allowed border-black/5 dark:border-white/5 text-neutral-400"
                      : "cursor-pointer bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-800 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] shadow-sm"
                  }`}
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

            </nav>
          )}

        </div>
      </section>

      {/* Floating Reveal Image with Skew Physics (List View Desktop Only) */}
      {viewMode === "list" && (
        <motion.div
          className="fixed top-0 left-0 w-[420px] h-[520px] pointer-events-none z-50 overflow-hidden rounded-2xl shadow-2xl border border-white/20 hidden lg:block"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            skewX: skew,
            skewY: skew,
          }}
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
          animate={{
            opacity: hoveredProject ? 1 : 0,
            scale: hoveredProject ? 1 : (shouldReduceMotion ? 1 : 0.8),
          }}
          transition={{ duration: shouldReduceMotion ? 0.05 : 0.35, ease: "easeOut" }}
        >
          <AnimatePresence>
            {hoveredProject && (
              <motion.div
                key={hoveredProject.id}
                initial={{ scale: shouldReduceMotion ? 1 : 1.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: shouldReduceMotion ? 1 : 1.05, opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.05 : 0.4, ease: [0.19, 1, 0.22, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={hoveredProject.img}
                  alt="Portfolio Item Preview"
                  fill
                  sizes="420px"
                  className={hoveredProject.desktopCapture?.fit === "contain" ? "bg-neutral-950 object-contain" : "object-cover"}
                />
                <div className="absolute inset-0 bg-black/20" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </main>
  );
}
