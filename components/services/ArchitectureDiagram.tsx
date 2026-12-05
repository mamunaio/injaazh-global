import { ArrowRight } from "lucide-react";

interface ArchitectureDiagramProps {
  description: string;
  entry: string;
  service: string;
  primary: string;
  secondary: string;
}

export default function ArchitectureDiagram({ description, entry, service, primary, secondary }: ArchitectureDiagramProps) {
  return (
    <figure
      aria-label={description}
      className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#6324FC26,transparent_72%)] p-[5%] dark:bg-[radial-gradient(ellipse_at_center,#6324FC40,transparent_72%)]"
    >
      <div aria-hidden="true" className="grid h-3/5 w-full grid-cols-[minmax(0,0.9fr)_8%_minmax(0,1.4fr)_12%_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_10%_minmax(0,1fr)_16%_minmax(0,1fr)] grid-rows-2 items-center gap-y-[12%] text-center [overflow-wrap:anywhere] font-mono text-[clamp(0.75rem,2.5vw,1.25rem)] font-semibold">
        <span className="row-span-2 grid min-h-11 place-items-center rounded-lg border border-black/10 bg-white px-1 py-2 text-neutral-800 shadow-sm dark:border-white/15 dark:bg-[#12121E] dark:text-white">
          {entry}
        </span>
        <span className="row-span-2 flex items-center text-[#6324FC] dark:text-[#A78BFA]">
          <span className="h-px flex-1 bg-current" />
          <ArrowRight className="-ml-1 size-3 shrink-0 sm:size-4" />
        </span>
        <span className="row-span-2 grid min-h-11 place-items-center rounded-lg border border-[#6324FC] bg-[#6324FC] px-1 py-2 text-white shadow-[0_0_24px_#6324FC40]">
          {service}
        </span>
        <span className="relative row-span-2 h-full text-[#6324FC] dark:text-[#A78BFA]">
          <span className="absolute left-0 top-1/2 h-px w-1/2 bg-current" />
          <span className="absolute bottom-[22%] left-1/2 top-[22%] w-px bg-current" />
          <span className="absolute left-1/2 right-0 top-[22%] flex -translate-y-1/2 items-center">
            <span className="h-px flex-1 bg-current" />
            <ArrowRight className="-ml-1 size-3 shrink-0 sm:size-4" />
          </span>
          <span className="absolute bottom-[22%] left-1/2 right-0 flex translate-y-1/2 items-center">
            <span className="h-px flex-1 bg-current" />
            <ArrowRight className="-ml-1 size-3 shrink-0 sm:size-4" />
          </span>
        </span>
        <span className="grid min-h-11 place-items-center rounded-lg border border-[#6324FC]/35 bg-white px-1 py-2 text-[#5220C6] shadow-sm dark:bg-[#161127] dark:text-[#C4B5FD]">
          {primary}
        </span>
        <span className="col-start-5 row-start-2 grid min-h-11 place-items-center rounded-lg border border-[#008494]/45 bg-white px-1 py-2 text-[#006B77] shadow-sm dark:border-[#00E5FF]/45 dark:bg-[#0A2028] dark:text-[#67E8F9]">
          {secondary}
        </span>
      </div>
    </figure>
  );
}
