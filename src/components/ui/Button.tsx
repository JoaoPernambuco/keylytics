import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white shadow-soft hover:bg-electric-700 hover:shadow-soft-lg active:translate-y-px",
  secondary:
    "bg-white text-navy border border-navy-200 hover:border-navy-300 hover:bg-navy-50",
  ghost: "text-navy hover:bg-navy-50",
  whatsapp:
    "bg-[#25D366] text-white shadow-soft hover:bg-[#1FB855] active:translate-y-px",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base py-3.5",
};

type ButtonAsLink = { href: string } & ComponentProps<typeof Link>;
type ButtonAsButton = { href?: undefined } & ComponentProps<"button">;

type Props = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & (ButtonAsLink | ButtonAsButton);

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    const external = href.startsWith("http") || href.startsWith("https");
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
