import { cn } from "../lib/cn";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow", light && "text-orange-400")}>
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className={cn("h2 mt-3", light && "text-white")}>{title}</h2>
      {description ? (
        <p className={cn("lead mt-4", light && "text-slate-300")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
