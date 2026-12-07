import { Armchair } from "lucide-react";
import { site } from "../lib/site";
import { cn } from "../lib/cn";

export default function Logo({ light = false, className }) {
  return (
    <a
      href="#home"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${site.name} — home`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-orange shadow-sm transition-colors group-hover:bg-navy-700">
        <Armchair className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[17px] font-extrabold tracking-tight",
            light ? "text-white" : "text-navy",
          )}
        >
          {site.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold uppercase tracking-[0.16em]",
            light ? "text-slate-400" : "text-muted",
          )}
        >
          {site.tagline}
        </span>
      </span>
    </a>
  );
}
