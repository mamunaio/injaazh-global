import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ServiceAuditCtaProps = { children: ReactNode } & (
  | { href: string; onClick?: never }
  | { href?: never; onClick: () => void }
);

export default function ServiceAuditCta({ children, href, onClick }: ServiceAuditCtaProps) {
  const className = "group relative isolate inline-flex min-h-11 max-w-full cursor-pointer items-stretch justify-center overflow-hidden rounded-full p-[1.5px] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(99,36,252,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] motion-reduce:transition-none dark:focus-visible:outline-[#00E5FF]";
  const content = (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
        <span className="aspect-square w-[150%] shrink-0 rounded-full bg-[conic-gradient(from_0deg,#6324FC,#00E5FF,#6324FC)] motion-safe:animate-[spin_6s_linear_infinite]" />
      </span>
      <span className="relative z-10 flex w-full min-w-0 items-center justify-center gap-3 rounded-full bg-white px-5 py-4 sm:px-8 dark:bg-[#060608]">
        <span className="min-w-0 text-center font-heading text-sm font-medium uppercase tracking-[0.15em] text-primary [overflow-wrap:anywhere]">
          {children}
        </span>
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#6324FC] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 dark:text-[#A78BFA]" />
      </span>
    </>
  );

  return href ? (
    <Link href={href} className={className}>{content}</Link>
  ) : (
    <button type="button" onClick={onClick} className={className}>{content}</button>
  );
}
