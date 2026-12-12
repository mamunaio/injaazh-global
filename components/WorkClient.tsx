"use client";

import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  animate,
  motion,
  AnimatePresence,
  useInView,
  useSpring,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Gauge,
  LayoutGrid,
  Layers,
  List,
  Search,
  ShieldCheck,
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
import { CardSpotlight, useCardSpotlight } from "./ui/CardSpotlight";
import { useProjectModal } from "@/components/ProjectModalContext";
import ServiceAuditCta from "@/components/services/ServiceAuditCta";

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

function AnimatedWorkCounter({
  from = 0,
  to,
  suffix = "",
  duration = 2,
}: {
  from?: number;
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  useEffect(() => {
    if (!isInView) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(from, to, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [from, to, duration, isInView]);

  return (
    <span ref={ref} aria-label={`${to.toLocaleString()}${suffix}`} className="tabular-nums">
      <span aria-hidden="true">
        {value.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}

interface PortfolioMetric {
  id: string;
  tag: string;
  to: number;
  suffix?: string;
  label: string;
  detail: string;
  status: string;
  accent: string;
  lightAccent: string;
  icon: typeof Layers;
}

function PortfolioMetricCard({ metric, idx }: { metric: PortfolioMetric; idx: number }) {
  const Icon = metric.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <CardSpotlight
        color={metric.accent}
        elevation="lift"
        className="h-full rounded-3xl bg-white dark:bg-[#0A0A0E] dark:bg-gradient-to-b dark:from-white/[0.04] dark:to-white/[0.01] border border-black/10 dark:border-white/[0.08] p-6 shadow-sm dark:shadow-2xl flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 motion-safe:group-hover:scale-110 shadow-xs"
              style={{
                backgroundColor: `${metric.accent}15`,
                border: `1px solid ${metric.accent}35`,
              }}
            >
              <Icon
                aria-hidden="true"
                className="w-5 h-5 text-[color:var(--wm-icon-light)] dark:text-[color:var(--wm-icon-dark)]"
                style={
                  {
                    "--wm-icon-light": metric.lightAccent,
                    "--wm-icon-dark": metric.accent,
                  } as CSSProperties
                }
              />
            </div>

            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/55 group-hover:text-neutral-900 dark:group-hover:text-white/90 transition-colors">
              {metric.id} {"//"} {metric.tag}
            </span>
          </div>

          <div
            className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[color:var(--wm-val-light)] dark:text-[color:var(--wm-val-dark)] mb-2 leading-none"
            style={
              {
                "--wm-val-light": metric.lightAccent,
                "--wm-val-dark": metric.accent,
              } as CSSProperties
            }
          >
            <AnimatedWorkCounter to={metric.to} suffix={metric.suffix} />
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 dark:text-white mb-1.5">
            {metric.label}
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-neutral-600 dark:text-white/55 leading-relaxed">
            {metric.detail}
          </p>
        </div>

        <div className="relative z-10 mt-5 pt-3.5 border-t border-black/10 dark:border-white/[0.06] flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[color:var(--wm-st-light)] dark:text-[color:var(--wm-st-dark)]"
            style={
              {
                "--wm-st-light": metric.lightAccent,
                "--wm-st-dark": metric.accent,
              } as CSSProperties
            }
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse shrink-0"
              style={{ backgroundColor: metric.accent }}
            />
            {metric.status}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 text-neutral-400 dark:text-white/25 group-hover:text-neutral-900 dark:group-hover:text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 shrink-0"
          />
        </div>
      </CardSpotlight>
    </motion.div>
  );
}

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

  if (cat.includes("TEMPLATE")) {
    return "TEMPLATE";
  }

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
    useCardSpotlight(accent, { elevation: "lift" });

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
      className="group relative flex flex-col rounded-3xl bg-white dark:bg-[#0D0D14]/90 border border-black/10 dark:border-white/10 backdrop-blur-xl overflow-hidden shadow-lg dark:shadow-xl transition-all duration-500 focus-within:ring-2 focus-within:ring-[#6324FC]/50 motion-safe:focus-within:-translate-y-1.5"
    >
      {/* Top Shimmer Light Sweep on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-black/15 dark:via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20"
      />

      {/* Dynamic Cursor Spotlight, Ambient Glow & Corner Brackets */}
      <SpotlightOverlay className={isFocused ? "!opacity-100" : ""} />
      <AmbientGlow className={isFocused ? "!opacity-100" : ""} />
      <CornerBrackets className={isFocused ? "!opacity-100" : ""} />

      {/* Top Category Header Bar (WD-006-C) */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3 border-b border-black/5 dark:border-white/5 bg-neutral-50/80 dark:bg-[#08080E]/90 backdrop-blur-sm">
        <div className="inline-flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: accent }}
          />
          <span className="font-mono text-[12px] tracking-wider text-neutral-600 dark:text-white/55 uppercase font-medium truncate">
            {project.category}
          </span>
        </div>
        <span className="font-mono text-[12px] text-neutral-500 dark:text-white/35 shrink-0">
          {"// "}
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
        <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-black/65 border border-black/10 dark:border-white/15 backdrop-blur-md font-mono text-[12px] text-neutral-900 dark:text-neutral-100 shadow-sm pointer-events-none z-10">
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
              className="font-heading normal-case text-2xl tracking-tight font-bold text-neutral-900 dark:text-white transition-colors duration-300"
              style={{
                color: isCardActive ? accentText : undefined,
              }}
            >
              {/* Stretched primary navigation anchor (WD-006-B) */}
              <Link href={caseStudyHref} className="normal-case focus:outline-none">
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
                  className="px-2.5 py-0.5 rounded-md bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/5 dark:border-white/[0.07] font-mono text-[12px] text-neutral-600 dark:text-white/55"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Links (WD-006-A & WD-006-B) */}
        <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/[0.06]">
          <div
            className="inline-flex items-center gap-2 font-mono text-xs sm:text-[13px] font-bold tracking-wider uppercase text-neutral-900 dark:text-white transition-colors duration-300 pointer-events-none"
            style={{
              color: isCardActive ? accentText : undefined,
            }}
            aria-hidden="true"
          >
            View Case Study
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300"
              style={{
                transform: !shouldReduceMotion && isCardActive ? "translateX(4px)" : "none",
              }}
            />
          </div>

          {project.link && !getProjectStatus(project.slug) && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.linkLabel ?? "Live Website"} for ${project.title} (opens in new tab)`}
              className="relative z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-neutral-600 dark:text-white/65 transition-colors shadow-sm flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2"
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

function FlagshipSpotlightCard({
  flagship,
  caseStudyHref,
}: {
  flagship: CatalogProject;
  caseStudyHref: string;
}) {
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
      {/* Top Gradient Accent Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#6324FC] via-[#00E5FF] to-[#6324FC] z-20"
      />

      {/* Dynamic Cursor Spotlight, Ambient Glow & Corner Brackets */}
      <SpotlightOverlay />
      <AmbientGlow />
      <CornerBrackets />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6324FC]/10 dark:bg-[#6324FC]/20 border border-[#6324FC]/30 dark:border-[#6324FC]/40 text-[#5220C6] dark:text-[#00E5FF] font-mono text-xs sm:text-[13px] font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Featured Spotlight
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-white/45">
              {flagship.category}
            </span>
          </div>

          <h2 className="font-heading normal-case text-4xl sm:text-5xl md:text-6xl tracking-tighter text-neutral-900 dark:text-white leading-[0.95]">
            {flagship.title}
          </h2>
          <ProjectStatusBadge slug={flagship.slug} />

          <p className="font-sans font-normal dark:font-light text-neutral-600 dark:text-white/75 text-base md:text-lg leading-relaxed">
            {flagship.spotlightDescription ??
              `${flagship.category} project for ${flagship.client}.`}
          </p>

          <div className="flex flex-wrap gap-2">
            {(flagship.tags || ["Next.js", "Enterprise", "High-Performance"]).map((t, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 text-xs sm:text-[13px] font-mono text-neutral-700 dark:text-white/75"
              >
                #{t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href={caseStudyHref}
              className="inline-flex min-h-12 items-center gap-3 px-6 py-3.5 rounded-full bg-[#6324FC] text-white font-mono text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase hover:bg-[#521bd6] transition-all duration-300 shadow-[0_10px_30px_rgba(99,36,252,0.4)] group/cta"
            >
              <span>Read Full Case Study</span>
              <ArrowRight className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover/cta:translate-x-1" />
            </Link>

            {flagship.link && !getProjectStatus(flagship.slug) && (
              <Link
                href={flagship.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${flagship.linkLabel ?? "Live Website"} for ${flagship.title} (opens in new tab)`}
                className="inline-flex min-h-12 items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5F5F0] dark:bg-white/[0.04] border border-black/10 dark:border-white/15 hover:border-[#6324FC] text-neutral-800 dark:text-white/85 hover:text-[#6324FC] dark:hover:text-white font-mono text-xs sm:text-[13px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 shadow-xs"
              >
                <span>{flagship.linkLabel ?? "Live Website"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Right Image Showcase */}
        <div className="lg:col-span-6">
          <Link
            href={caseStudyHref}
            aria-label={`Read the ${flagship.title} case study`}
            className="block relative aspect-[16/10] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl dark:shadow-2xl group/img bg-neutral-100 dark:bg-[#0B0B11]"
          >
            <Image
              src={flagship.img}
              alt={flagship.img === missingPreview ? "" : flagship.title}
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1400px) 50vw, 580px"
              className={
                flagship.desktopCapture?.fit === "contain"
                  ? "object-contain"
                  : "object-cover object-top motion-safe:group-hover/img:scale-105 motion-safe:group-focus-within/img:scale-105 transition-transform duration-700"
              }
              priority
            />
            {flagship.img === missingPreview && (
              <span className="absolute inset-0 grid place-items-center text-sm text-neutral-700 dark:text-white/80">
                Preview unavailable
              </span>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs sm:text-[13px] font-mono text-neutral-900 dark:text-neutral-100 bg-white/90 dark:bg-black/65 backdrop-blur-md px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 shadow-sm">
              <span className="font-semibold truncate">{flagship.client}</span>
              <span className="text-[#5220C6] dark:text-[#00E5FF] font-bold shrink-0">
                {flagship.year}
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function WorkClient() {
  const { openModal } = useProjectModal();
  const shouldReduceMotion = useReducedMotion();
  const nextSearchParams = useSearchParams();
  const catalogSearch = useSyncExternalStore(
    subscribeToCatalogUrl,
    getCatalogUrlSearch,
    () => nextSearchParams.toString()
  );
  const searchParams = useMemo(() => new URLSearchParams(catalogSearch), [catalogSearch]);
  const activeFilter =
    filterCategories.find((category) => category.value === searchParams.get("category"))?.key ??
    "ALL";
  const searchQuery = searchParams.get("q") ?? "";
  const viewMode = searchParams.get("view") === "list" ? "list" : "grid";
  const pageParam = searchParams.get("page") ?? "1";
  const requestedPage = /^\d+$/.test(pageParam) ? Number(pageParam) : 1;
  const [hoveredProject, setHoveredProject] = useState<CatalogProject | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);
  const [hoveredListId, setHoveredListId] = useState<string | null>(null);
  const [focusedListId, setFocusedListId] = useState<string | null>(null);
  const isMobile = useSyncExternalStore(
    subscribeToMobilePagination,
    getMobilePagination,
    () => false
  );

  const headingRef = useRef<HTMLHeadingElement>(null);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    return {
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
  }, []);

  const portfolioMetrics = useMemo<PortfolioMetric[]>(
    () => [
      {
        id: "01",
        tag: "ARCHIVE",
        to: categoryCounts.ALL,
        suffix: "+",
        label: "Curated Works",
        detail: "Flagship builds, SaaS apps & UI systems shipped",
        status: "Verified Case Studies",
        accent: "#6324FC",
        lightAccent: "#5220C6",
        icon: Layers,
      },
      {
        id: "02",
        tag: "CLIENTS",
        to: categoryCounts["CLIENT WEBSITE"],
        label: "Client Websites",
        detail: "Live production platforms & conversion portals",
        status: "US · UK · CA · AU · UAE",
        accent: "#00E5FF",
        lightAccent: "#087889",
        icon: Globe,
      },
      {
        id: "03",
        tag: "SOFTWARE",
        to: categoryCounts["WEB APP"],
        label: "Web Apps & SaaS",
        detail: "Multi-tenant workspaces, APIs & fintech UIs",
        status: "Next.js & Edge Runtime",
        accent: "#00FFA3",
        lightAccent: "#087C59",
        icon: Code2,
      },
      {
        id: "04",
        tag: "SPEED",
        to: 99,
        suffix: "+",
        label: "Core Web Vitals",
        detail: "Sub-second TTFB and technical SEO architecture",
        status: "Lighthouse Verified",
        accent: "#F59E0B",
        lightAccent: "#985600",
        icon: Gauge,
      },
    ],
    [categoryCounts]
  );

  // Filter & Search Logic
  const filteredProjects = useMemo(() => {
    return catalogProjects.filter((project) => {
      if (activeFilter !== "ALL") {
        const group = getProjectCategoryGroup(project);
        if (group !== activeFilter) return false;
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = project.title.toLowerCase().includes(q);
        const matchesClient = project.client.toLowerCase().includes(q);
        const matchesCategoryName = project.category.toLowerCase().includes(q);
        const matchesTags =
          project.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
        const matchesYear = project.year.toLowerCase().includes(q);
        return (
          matchesTitle ||
          matchesClient ||
          matchesCategoryName ||
          matchesTags ||
          matchesYear
        );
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

  function updateCatalog(
    params: Partial<Record<"q" | "category" | "view" | "page", string>>
  ) {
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

  const handlePageChange = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    newPage: number
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    if (newPage < 1 || newPage > totalPages) return;
    updateCatalog({ page: newPage === 1 ? "" : String(newPage) });
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  function scrollToCatalog(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;

    const target = document.getElementById("work-catalog");
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  const flagship =
    filteredProjects.find((project) => project.featured) ??
    filteredProjects.find(
      (project) => project.link && !getProjectStatus(project.slug)
    ) ??
    filteredProjects[0];

  // Mouse tracking for List View hover preview (MotionValues prevent React re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 160, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 160, mass: 0.5 });

  const velocity = useMotionValue(0);
  const lastX = useRef(0);

  useEffect(() => {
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
    <main className="w-full min-h-screen bg-[#F5F5F0] dark:bg-[#060608] text-neutral-900 dark:text-white relative font-sans selection:bg-[#6324FC] selection:text-white">
      {/* Single inner wrapper protects light mode from globals.css homepage nth-child rules while preserving sticky via overflow-x-clip */}
      <div className="relative overflow-x-clip">
        {/* ─────────────────────────────────────────────────────────────
            1. CINEMATIC HERO & PORTFOLIO TELEMETRY
        ───────────────────────────────────────────────────────────── */}
        <section className="relative w-full pt-32 sm:pt-36 md:pt-44 pb-16 md:pb-24 border-b border-black/10 dark:border-white/[0.08] overflow-hidden">
          {/* Architectural Grid + GPU-Accelerated Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_85%_60%_at_50%_0%,#000_65%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[720px] h-[720px] bg-[radial-gradient(circle,rgba(99,36,252,0.16)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,36,252,0.22)_0%,transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-15%] left-[-8%] w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.11)_0%,transparent_68%)]"
          />

          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {/* Top Badge */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs sm:text-[14px] tracking-[0.25em] sm:tracking-[0.38em] uppercase text-neutral-600 dark:text-white/55 mb-6">
              <span className="w-2 h-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
              <span>PORTFOLIO &amp; CASE STUDIES</span>
              <span
                aria-hidden="true"
                className="hidden sm:inline text-neutral-300 dark:text-white/20"
              >
                •
              </span>
              <span className="text-[#5220C6] dark:text-[#00E5FF] font-semibold">
                {catalogProjects.length} CURATED WORKS
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-14 mb-12 md:mb-16">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-[6.25rem] leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white focus:outline-none"
              >
                CRAFTED FOR <br />
                <span className="text-[#6324FC] italic drop-shadow-[0_0_35px_rgba(99,36,252,0.3)] mr-4 sm:mr-6">
                  IMPACT.
                </span>
                <span className="stroke-text opacity-95">SCALE.</span>
              </h1>

              <div className="max-w-md lg:border-l-2 lg:border-[#6324FC]/50 lg:pl-8 space-y-5">
                <p className="font-sans font-normal dark:font-light text-neutral-700 dark:text-white/75 text-base sm:text-lg leading-relaxed">
                  From high-frequency digital marketplaces to enterprise logistics
                  engines and multi-tenant SaaS. Explore how we transform ambitious
                  visions into revenue-generating digital realities.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-[13px] text-neutral-600 dark:text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Zap
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087889] dark:text-[#00E5FF]"
                    />
                    Sub-Second Edge
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#5220C6] dark:text-[#A78BFA]"
                    />
                    Global CDN
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-[#087C59] dark:text-[#00FFA3]"
                    />
                    Production Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Action Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-14 md:mb-16">
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>

              <a
                href="#work-catalog"
                onClick={scrollToCatalog}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 bg-white/85 dark:bg-white/[0.03] font-heading text-sm font-semibold uppercase tracking-[0.14em] text-neutral-900 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] dark:hover:border-[#00E5FF] dark:hover:text-[#00E5FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Browse All {catalogProjects.length} Works</span>
                <ArrowDown aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>

            {/* 4-Card Portfolio Telemetry Strip with Animated Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              {portfolioMetrics.map((metric, idx) => (
                <PortfolioMetricCard key={metric.id} metric={metric} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            2. FEATURED PROJECT FOR THE CURRENT CATEGORY
        ───────────────────────────────────────────────────────────── */}
        {flagship && currentPage === 1 && searchQuery === "" && (
          <section className="py-12 md:py-16 px-6 lg:px-12 bg-white/60 dark:bg-[#08080C] border-b border-black/10 dark:border-white/[0.06] relative z-10">
            <div className="max-w-[1400px] mx-auto">
              <FlagshipSpotlightCard
                flagship={flagship}
                caseStudyHref={getCaseStudyHref(flagship.slug)}
              />
            </div>
          </section>
        )}

        {/* ─────────────────────────────────────────────────────────────
            3. CONTROLS TOOLBAR (CATEGORIES + SEARCH + VIEW TOGGLE)
        ───────────────────────────────────────────────────────────── */}
        <section
          id="work-catalog"
          className="sticky top-20 z-40 scroll-mt-20 bg-[#F5F5F0]/92 dark:bg-[#060608]/92 backdrop-blur-2xl py-4 md:py-5 border-b border-black/10 dark:border-white/10 transition-all"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-6">
            {/* Category Filter Pills with Item Counts */}
            <div
              className="flex w-full flex-wrap items-center gap-2 py-1 sm:gap-2.5 md:w-auto"
              role="group"
              aria-label="Filter projects by category"
              tabIndex={0}
            >
              {filterCategories.map((cat) => {
                const count =
                  categoryCounts[cat.key as keyof typeof categoryCounts] || 0;
                const isActive = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => updateCatalog({ category: cat.value, page: "" })}
                    aria-pressed={isActive}
                    className={`shrink-0 flex items-center gap-2 font-mono text-xs sm:text-[13px] tracking-wider uppercase px-3.5 sm:px-4 py-2 min-h-11 rounded-full border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF] ${
                      isActive
                        ? "bg-[#6324FC] text-white border-[#6324FC] shadow-[0_0_20px_rgba(99,36,252,0.4)]"
                        : "bg-white dark:bg-white/[0.03] text-neutral-700 dark:text-white/60 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-900 dark:hover:text-white shadow-xs"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-white/50"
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
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 dark:text-white/45" />
                <input
                  id="work-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => updateCatalog({ q: e.target.value, page: "" })}
                  placeholder="Search projects or tags..."
                  className="w-full min-h-11 pl-10 pr-9 py-2 bg-white dark:bg-[#111118] border border-black/10 dark:border-white/10 rounded-full text-xs sm:text-[13px] font-mono text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-white/35 focus:outline-none focus:border-[#6324FC] transition-colors shadow-xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => updateCatalog({ q: "", page: "" })}
                    aria-label="Clear search input"
                    className="absolute right-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full text-neutral-500 hover:bg-black/5 hover:text-neutral-900 dark:text-white/45 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Grid ↔ List View Switcher */}
              <div
                className="flex items-center bg-white dark:bg-[#111118] p-1 rounded-full border border-black/10 dark:border-white/10 shadow-xs"
                role="group"
                aria-label="View layout options"
              >
                <button
                  type="button"
                  onClick={() => updateCatalog({ view: "" })}
                  aria-pressed={viewMode === "grid"}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#6324FC] text-white shadow-[0_0_15px_rgba(99,36,252,0.45)]"
                      : "text-neutral-500 dark:text-white/45 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                  title="Grid View"
                  aria-label="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => updateCatalog({ view: "list" })}
                  aria-pressed={viewMode === "list"}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    viewMode === "list"
                      ? "bg-[#6324FC] text-white shadow-[0_0_15px_rgba(99,36,252,0.45)]"
                      : "text-neutral-500 dark:text-white/45 hover:text-neutral-900 dark:hover:text-white"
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
        <section className="w-full py-16 md:py-20 px-6 lg:px-12 relative z-10 border-b border-black/10 dark:border-white/[0.06]">
          <div className="max-w-[1400px] mx-auto">
            {/* Search/Empty State */}
            {filteredProjects.length === 0 && (
              <div className="py-20 text-center space-y-5 rounded-3xl bg-white dark:bg-[#0A0A0F] border border-black/10 dark:border-white/10 p-10 shadow-sm dark:shadow-none">
                <div className="w-16 h-16 rounded-2xl bg-[#6324FC]/10 border border-[#6324FC]/25 flex items-center justify-center mx-auto text-[#6324FC] dark:text-[#A78BFA]">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl text-neutral-900 dark:text-white uppercase">
                  No Projects Found
                </h3>
                <p className="font-sans text-sm sm:text-base text-neutral-600 dark:text-white/55 max-w-sm mx-auto">
                  No matching portfolio items for &quot;{searchQuery}&quot;. Try a
                  different keyword or reset filters.
                </p>
                <button
                  type="button"
                  onClick={() => updateCatalog({ q: "", category: "", page: "" })}
                  className="min-h-11 px-6 py-2.5 rounded-full bg-[#6324FC] text-white font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-wider hover:bg-[#521bd6] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* VIEW MODE: GRID VIEW */}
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

            {/* VIEW MODE: LIST VIEW */}
            {viewMode === "list" && filteredProjects.length > 0 && (
              <div className="flex flex-col w-full border-t border-black/10 dark:border-white/10">
                {paginatedProjects.map((project) => {
                  const accent = project.accent || "#6324FC";
                  const accentText = project.lightAccent
                    ? `light-dark(${project.lightAccent}, ${accent})`
                    : accent;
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
                      <Link
                        href={getCaseStudyHref(project.slug)}
                        className="flex min-w-0 flex-1 flex-col items-start justify-between gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:flex-row xl:items-center"
                      >
                        {/* Left: ID + Inline Thumbnail (Mobile & Tablet) + Title */}
                        <div className="flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 w-full xl:w-auto">
                          <span
                            className="font-mono text-sm text-neutral-500 dark:text-white/35 transition-colors shrink-0"
                            style={{
                              color: isListRowActive ? accentText : undefined,
                            }}
                          >
                            {project.id}
                          </span>

                          {/* Inline Thumbnail for Mobile & Tablet */}
                          <div className="lg:hidden relative w-16 h-12 sm:w-20 sm:h-14 md:w-24 md:h-16 rounded-xl overflow-hidden shrink-0 border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-white/[0.03] shadow-sm">
                            <Image
                              src={project.img}
                              alt=""
                              fill
                              sizes="(max-width: 639px) 64px, (max-width: 767px) 80px, (max-width: 1023px) 96px, 1px"
                              className={
                                project.desktopCapture?.fit === "contain"
                                  ? "object-contain"
                                  : "object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                              }
                            />
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <h3
                              className="font-heading normal-case text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tighter text-neutral-900 dark:text-white transition-colors duration-300 [overflow-wrap:anywhere]"
                              style={{
                                color: isListRowActive ? accentText : undefined,
                              }}
                            >
                              {project.title}
                            </h3>
                            <ProjectStatusBadge slug={project.slug} />
                            <div className="font-mono text-[13px] sm:text-[14px] text-neutral-500 dark:text-white/45 xl:hidden">
                              {project.category} • {project.client}
                            </div>
                          </div>
                        </div>

                        {/* Right: Meta Info & Circle CTA */}
                        <div className="hidden shrink-0 xl:flex items-center gap-5 font-mono text-[14px] tracking-wider">
                          <span className="text-neutral-600 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white group-focus:text-neutral-900 dark:group-focus:text-white transition-colors w-36 text-right">
                            {project.category}
                          </span>
                          <span className="text-neutral-500 dark:text-white/45 group-hover:text-neutral-900 dark:group-hover:text-white group-focus:text-neutral-900 dark:group-focus:text-white transition-colors w-28 text-right">
                            {project.client}
                          </span>
                          <span className="text-neutral-500 dark:text-white/35">
                            {project.year}
                          </span>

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
                                color: isListRowActive
                                  ? project.accentForeground ?? "#ffffff"
                                  : undefined,
                                transform:
                                  !shouldReduceMotion && isListRowActive
                                    ? "translate(2px, -2px)"
                                    : "none",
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
                          className="inline-flex min-h-11 max-w-full items-center gap-2 self-start rounded-full border border-black/10 px-4 py-2 font-mono text-sm text-neutral-700 transition-colors hover:border-[#6324FC] hover:text-[#6324FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:border-white/10 dark:text-white/80 dark:hover:text-white lg:shrink-0 lg:self-center"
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

            {/* PAGINATION CONTROLS */}
            {filteredProjects.length > ITEMS_PER_PAGE && (
              <nav
                aria-label="Pagination Navigation"
                className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6"
              >
                {/* Range Counter */}
                <div
                  className="font-mono text-sm text-neutral-600 dark:text-white/50"
                  aria-live="polite"
                >
                  Showing{" "}
                  <span className="text-neutral-900 dark:text-white font-semibold">
                    {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                  </span>{" "}
                  –{" "}
                  <span className="text-neutral-900 dark:text-white font-semibold">
                    {Math.min(currentPage * ITEMS_PER_PAGE, filteredProjects.length)}
                  </span>{" "}
                  of{" "}
                  <span className="text-neutral-900 dark:text-white font-semibold">
                    {filteredProjects.length}
                  </span>{" "}
                  Works
                </div>

                {/* Numbered Page Buttons & Prev/Next */}
                <div className="flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-1">
                  <a
                    href={currentPage === 1 ? undefined : getPageHref(currentPage - 1)}
                    onClick={(event) => handlePageChange(event, currentPage - 1)}
                    aria-disabled={currentPage === 1 || undefined}
                    className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl border transition-all flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2 ${
                      currentPage === 1
                        ? "opacity-30 cursor-not-allowed border-black/5 dark:border-white/5 text-neutral-400"
                        : "cursor-pointer bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-800 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] shadow-xs"
                    }`}
                    aria-label="Previous Page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </a>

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
                            : "bg-white dark:bg-white/[0.03] text-neutral-700 dark:text-white/70 border-black/10 dark:border-white/10 hover:border-[#6324FC] hover:text-neutral-950 dark:hover:text-white shadow-xs"
                        }`}
                      >
                        {pageNum < 10 ? `0${pageNum}` : pageNum}
                      </a>
                    );
                  })}

                  <a
                    href={
                      currentPage === totalPages
                        ? undefined
                        : getPageHref(currentPage + 1)
                    }
                    onClick={(event) => handlePageChange(event, currentPage + 1)}
                    aria-disabled={currentPage === totalPages || undefined}
                    className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl border transition-all flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324FC] focus-visible:ring-offset-2 ${
                      currentPage === totalPages
                        ? "opacity-30 cursor-not-allowed border-black/5 dark:border-white/5 text-neutral-400"
                        : "cursor-pointer bg-white dark:bg-white/[0.03] border-black/10 dark:border-white/10 text-neutral-800 dark:text-white hover:border-[#6324FC] hover:text-[#6324FC] shadow-xs"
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

        {/* ─────────────────────────────────────────────────────────────
            5. CLOSING EXECUTIVE CONVERSION CTA
        ───────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="work-cta-heading"
          className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#F5F5F0] via-[#EAEAE5] to-[#F5F5F0] dark:from-[#060608] dark:via-[#0A0A10] dark:to-[#060608]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-[radial-gradient(circle,rgba(99,36,252,0.14)_0%,transparent_70%)]"
          />

          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.04] border border-black/10 dark:border-white/[0.08] font-mono text-xs sm:text-[13px] uppercase tracking-wider text-neutral-700 dark:text-white/75 mb-8 shadow-xs dark:shadow-none">
              <Sparkles
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#6324FC] dark:text-[#00E5FF]"
              />
              <span>NEXT FLAGSHIP BUILD // DIRECT PRINCIPAL ACCESS</span>
            </div>

            <h2
              id="work-cta-heading"
              className="font-heading text-4xl sm:text-6xl md:text-7xl leading-[0.88] tracking-tighter uppercase text-neutral-900 dark:text-white mb-7"
            >
              READY TO BUILD{" "}
              <span className="italic text-[#6324FC] drop-shadow-[0_0_35px_rgba(99,36,252,0.35)]">
                YOUR NEXT
              </span>
              <br />
              <span className="stroke-text opacity-95">FLAGSHIP?</span>
            </h2>

            <p className="font-sans font-normal dark:font-light text-base sm:text-xl text-neutral-700 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              Share your goals, timeline, and technical bottlenecks with our
              founding architects. We&apos;ll map out a clear roadmap engineered
              for speed, search authority, and measurable revenue.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <ServiceAuditCta onClick={() => openModal()}>
                Start a Project
              </ServiceAuditCta>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-800 dark:text-white/85 bg-white/90 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-black/10 dark:border-white/15 hover:border-[#6324FC] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
              >
                <span>Explore Services</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#6324FC] dark:text-[#A78BFA]"
                />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-mono text-neutral-600 dark:text-white/50 pt-8 border-t border-black/10 dark:border-white/[0.08]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087C59] dark:text-[#00FFA3]"
                />
                Signed NDA Guaranteed
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap
                  aria-hidden="true"
                  className="w-4 h-4 text-[#087889] dark:text-[#00E5FF]"
                />
                99+ Core Web Vitals Standard
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="w-4 h-4 text-[#5220C6] dark:text-[#A78BFA]"
                />
                100% In-House Engineering
              </span>
            </div>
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
              scale: hoveredProject ? 1 : shouldReduceMotion ? 1 : 0.8,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.05 : 0.35,
              ease: "easeOut",
            }}
          >
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  key={hoveredProject.id}
                  initial={{ scale: shouldReduceMotion ? 1 : 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: shouldReduceMotion ? 1 : 1.05, opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.05 : 0.4,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={hoveredProject.img}
                    alt="Portfolio Item Preview"
                    fill
                    sizes="420px"
                    className={
                      hoveredProject.desktopCapture?.fit === "contain"
                        ? "bg-neutral-950 object-contain"
                        : "object-cover object-top"
                    }
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </main>
  );
}
