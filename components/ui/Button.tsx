import Link from "next/link";
import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import { resolveOpportunityCtaHref } from "@/lib/opportunity-cta";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "on-dark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-full)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-[0.95rem] px-5 py-2.5",
  lg: "text-base px-7 py-3.5",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--accent-600)] text-[var(--accent-fg)] hover:bg-[var(--accent-700)] focus-visible:outline-[var(--accent-700)]",
  secondary:
    "bg-transparent text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--ink)] hover:bg-[var(--surface)] focus-visible:outline-[var(--ink)]",
  outline:
    "bg-transparent text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--ink)] hover:bg-[var(--surface)] focus-visible:outline-[var(--ink)]",
  ghost:
    "bg-transparent text-[var(--accent-700)] hover:bg-[var(--accent-50)] focus-visible:outline-[var(--accent-700)]",
  "on-dark":
    "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-2)] focus-visible:outline-white",
};

/** Shared button classes — also used to style non-interactive CTA labels
 *  rendered inside a card that is already a link. */
export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = ""
) {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

type ButtonAsLink = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Set false to use `href` verbatim, skipping the explore-opportunities normalization. */
  resolveCta?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  resolveCta = true,
  ...rest
}: ButtonAsLink) {
  // CTAs that invite exploring opportunities always resolve to the directory,
  // unless a caller explicitly opts out (e.g. the volunteer/internship cards,
  // which must land on their own program pages).
  const resolvedHref =
    (resolveCta
      ? resolveOpportunityCtaHref(href, typeof children === "string" ? children : undefined)
      : href) ?? href;
  return (
    <Link href={resolvedHref} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

type NativeButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

/** A button-styled native anchor for destinations that must navigate without client-side routing. */
export function NativeButton({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: NativeButtonProps) {
  const resolvedHref =
    resolveOpportunityCtaHref(href, typeof children === "string" ? children : undefined) ?? href;
  return (
    <a href={resolvedHref} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
