import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

const base =
  "inline-flex items-center justify-center px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] rounded-[2px] transition-opacity duration-[80ms] hover:opacity-90 font-body";

const variants: Record<Variant, string> = {
  primary: "bg-terracotta text-cream",
  ghost: "border border-terracotta text-terracotta bg-transparent",
};

export function Button({ href, children, variant = "primary", ...rest }: Props) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const className = `${base} ${variants[variant]}`;

  if (isExternal) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
