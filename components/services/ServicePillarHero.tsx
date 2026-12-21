import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, ChevronRight } from "lucide-react";
import Link from "next/link";

/**
 * Shared hero for the main service pages (/services/web-dev, /services/seo, …).
 * Same heading, eyebrow and button styles as the sub-service hero
 * (WebDevDetailHero), so every service page opens the same way.
 */
interface ServicePillarHeroProps {
  eyebrow: string;
  title: string;
  accentTitle: string;
  children: ReactNode;
  pills: string[];
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel: string;
  secondaryHref: string;
}

export default function ServicePillarHero({
  eyebrow,
  title,
  accentTitle,
  children,
  pills,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  secondaryHref,
}: ServicePillarHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/10 pb-16 pt-32 text-neutral-900 md:pb-24 md:pt-40 dark:border-white/10 dark:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[160px]" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-3 font-mono text-sm uppercase tracking-[0.25em] text-neutral-600 dark:text-white/65">
          <Link href="/services" className="flex items-center gap-1.5 uppercase transition-colors hover:text-[#6324FC] dark:hover:text-[#A78BFA]">
            Services
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </Link>
          <span className="flex items-center gap-3 text-[#5220C6] dark:text-[#A78BFA]">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
            {eyebrow}
          </span>
        </nav>

        <h1 className="mb-8 max-w-5xl [overflow-wrap:anywhere] font-heading text-[clamp(2.25rem,7vw,5.5rem)] uppercase leading-[0.95] tracking-tighter">
          {title}
          <br />
          <span className="italic text-[#6324FC] dark:text-[#A78BFA]">{accentTitle}</span>
        </h1>

        <p className="mb-10 max-w-3xl border-l-2 border-[#6324FC]/50 pl-6 font-sans text-lg leading-relaxed text-neutral-600 sm:text-xl dark:text-white/70">
          {children}
        </p>

        <ul className="mb-12 flex flex-wrap items-center gap-2 sm:gap-3">
          {pills.map((pill) => (
            <li
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 font-sans text-sm text-neutral-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white/75"
            >
              <Check aria-hidden="true" className="size-3.5 text-[#6324FC] dark:text-[#A78BFA]" />
              {pill}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onPrimary}
            className="group inline-flex min-h-11 max-w-full cursor-pointer items-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-6 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-[0_8px_24px_#6324FC55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
          >
            {primaryLabel}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
          </button>
          <a
            href={secondaryHref}
            className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-black/15 bg-white/60 px-6 py-3.5 font-mono text-sm font-semibold uppercase tracking-wider text-neutral-800 transition-colors hover:border-[#6324FC]/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:border-white/15 dark:bg-white/5 dark:text-white/85 dark:hover:bg-white/10"
          >
            {secondaryLabel}
            <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-[#6324FC] transition-transform motion-safe:group-hover:translate-y-0.5 dark:text-[#A78BFA]" />
          </a>
        </div>
      </div>
    </section>
  );
}
