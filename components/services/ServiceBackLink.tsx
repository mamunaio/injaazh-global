import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ServiceBackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-[#6324FC]/25 bg-white px-4 py-2 font-mono text-sm uppercase tracking-wider text-neutral-700 shadow-sm transition-colors hover:border-[#6324FC]/55 hover:bg-[#6324FC]/5 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324FC] motion-reduce:transition-none dark:border-[#A78BFA]/30 dark:bg-[#0E0E14] dark:text-white/80 dark:hover:border-[#A78BFA]/60 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:outline-[#00E5FF]"
    >
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#6324FC]/15 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5 dark:bg-[#A78BFA]/20">
        <ArrowLeft aria-hidden="true" className="size-3.5" />
      </span>
      {label}
    </Link>
  );
}
