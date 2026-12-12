import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ServiceBackLink from "./ServiceBackLink";
import { CardSpotlight } from "../ui/CardSpotlight";

interface HeroCopy {
  division: string;
  showLocalGlow?: boolean;
  visualClassName?: string;
  backLink?: { href: string; label: string };
  title: string;
  accentTitle: string;
  action: ReactNode;
  children: ReactNode;
}

type WebDevDetailHeroProps = HeroCopy & (
  | { image: string; imageAlt?: string; imageFit?: "cover" | "contain"; visual?: never }
  | { visual: ReactNode; image?: never; imageAlt?: never; imageFit?: never }
);

export default function WebDevDetailHero({
  division,
  showLocalGlow = true,
  visualClassName = "",
  backLink,
  title,
  accentTitle,
  action,
  image,
  imageAlt = "",
  imageFit = "cover",
  visual,
  children,
}: WebDevDetailHeroProps) {
  return (
    <section className={`relative overflow-hidden border-b border-black/5 text-neutral-900 dark:border-white/5 dark:text-white ${showLocalGlow ? "bg-background!" : ""}`}>
      {showLocalGlow && <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#6324FC]/15 via-[#00E5FF]/10 to-transparent blur-[160px]" />}
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-32 md:pt-40 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-12">
        <div className="min-w-0">
          {backLink && (
            <div className="mb-6">
              <ServiceBackLink {...backLink} />
            </div>
          )}
          <div className="mb-6 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.25em] text-neutral-600 dark:text-white/65">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#6324FC] shadow-[0_0_10px_#6324FC] motion-safe:animate-pulse" />
            {division}
          </div>
          <h1 className="mb-6 [overflow-wrap:anywhere] font-heading text-[clamp(1.875rem,7vw,4.5rem)] uppercase leading-[0.95] tracking-tighter">
            {title}<br />
            <span className="text-[#6324FC] italic dark:text-[#A78BFA]">{accentTitle}</span>
          </h1>
          <p className="mb-8 max-w-2xl border-l-2 border-[#6324FC]/50 pl-4 font-sans text-base leading-relaxed text-neutral-600 md:text-lg dark:text-white/65">
            {children}
          </p>
          {typeof action === "string" ? (
            <Link
              href="/contact"
              className="group inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-[#6324FC] bg-[#6324FC] px-5 py-3 font-mono text-sm font-semibold tracking-wider text-white shadow-sm transition-[background-color,box-shadow] hover:bg-[#521BD6] hover:shadow-[0_8px_24px_#6324FC55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] dark:focus-visible:outline-[#00E5FF]"
            >
              {action}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
            </Link>
          ) : action}
        </div>

        <CardSpotlight elevation="subtle" className={`aspect-[16/10] min-w-0 rounded-3xl border border-black/10 bg-white shadow-lg dark:border-white/10 dark:bg-[#0D0D14] ${visualClassName}`}>
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 45vw"
              className={`object-center transition-transform duration-700 motion-safe:group-hover:scale-105 ${imageFit === "contain" ? "bg-[#101321] object-contain" : "object-cover"}`}
            />
          ) : visual}
        </CardSpotlight>
      </div>
    </section>
  );
}
