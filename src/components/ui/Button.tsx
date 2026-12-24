import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "onDark" | "lime" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-heading font-semibold tracking-tight rounded-edge transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-500 text-white hover:bg-accent-600 shadow-[0_1px_2px_rgb(10_20_36/0.15)] hover:shadow-[0_10px_28px_-12px_rgb(51_99_224/0.55)]",
  secondary:
    "bg-navy-950 text-ivory-50 hover:bg-navy-900",
  outline:
    "border border-navy-200 text-navy-900 hover:border-navy-900 hover:bg-navy-50",
  onDark:
    "border border-white/30 text-ivory-100 hover:border-white/70 hover:bg-white/5",
  lime: "bg-lime-400 text-navy-975 hover:bg-lime-300",
  ghost: "text-navy-700 hover:text-accent-600 hover:bg-navy-50",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2.5",
  md: "text-[0.95rem] px-6 py-3",
  lg: "text-base px-7 py-3.5",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<React.ComponentPropsWithoutRef<typeof Link>, keyof CommonProps>;

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps>;

/** Polymorphic button/link — renders Next Link when `href` is present. */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
    children,
    ...rest
  } = props as CommonProps & Record<string, unknown>;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as { href: string } & Record<string, unknown>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
        {withArrow ? <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" /> : null}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as Record<string, unknown>)}>
      {children}
      {withArrow ? <ArrowRight aria-hidden className="size-4" /> : null}
    </button>
  );
}
