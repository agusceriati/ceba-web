import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-3 rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-clay shadow-[0_1px_0_rgba(255,255,255,.08)_inset]",
  secondary: "bg-card text-ink ring-1 ring-line hover:ring-ink/30",
  light: "bg-paper text-ink hover:bg-white",
  "outline-light": "text-white ring-1 ring-white/30 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-[44px] pl-5 pr-2 text-[15px]",
  lg: "min-h-[52px] pl-6 pr-2 text-base",
};

function Arrow({ variant, external }: { variant: Variant; external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const chip =
    variant === "primary"
      ? "bg-white/10 text-white group-hover:bg-white group-hover:text-clay"
      : variant === "outline-light"
        ? "bg-white/10 text-white group-hover:bg-white group-hover:text-ink"
        : "bg-ink text-white group-hover:bg-clay";
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid h-8 w-8 place-items-center overflow-hidden rounded-full transition-colors duration-300",
        chip,
      )}
    >
      <Icon className="h-4 w-4 transition-transform duration-300 ease-soft group-hover:translate-x-6" />
      <Icon className="absolute h-4 w-4 -translate-x-6 transition-transform duration-300 ease-soft group-hover:translate-x-0" />
    </span>
  );
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; arrow?: boolean; className?: string };

export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  external,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean }) {
  return (
    <a
      className={cn(base, variants[variant], sizes[size], !arrow && "pr-5", className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      {arrow && <Arrow variant={variant} external={external} />}
      {external && <span className="sr-only">(se abre en una pestaña nueva)</span>}
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], !arrow && "pr-5", className)} {...rest}>
      <span>{children}</span>
      {arrow && <Arrow variant={variant} />}
    </button>
  );
}

/** Link de texto con subrayado animado. */
export function TextLink({
  children,
  className,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-2 font-medium text-ink underline decoration-ink/25 decoration-1 underline-offset-[6px] transition-colors hover:text-clay hover:decoration-clay",
        className,
      )}
      {...rest}
    >
      {children}
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
    </a>
  );
}
