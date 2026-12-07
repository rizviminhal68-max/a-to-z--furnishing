import { cn } from "../lib/cn";

const variants = {
  primary:
    "bg-orange text-navy-900 hover:bg-orange-600 shadow-sm hover:shadow-md",
  dark: "bg-navy text-white hover:bg-navy-700 shadow-sm",
  outline:
    "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-navy-50",
  whatsapp: "bg-whatsapp text-white hover:bg-[#0b6339] shadow-sm",
  light: "bg-white text-navy hover:bg-navy-50 shadow-sm",
  ghost:
    "border border-white/25 bg-white/0 text-white hover:bg-white/10 backdrop-blur-sm",
};

const sizes = {
  sm: "h-10 px-4 text-sm rounded-lg",
  md: "h-12 px-5 text-sm rounded-xl",
  lg: "h-14 px-7 text-base rounded-xl",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
