import type { ReactNode } from "react";
import { Link } from "@/lib/i18n/navigation";

type Variant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base = "inline-flex items-center justify-center gap-2 font-bold rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  secondary: "bg-white text-primary border-2 border-line hover:border-brand-300 hover:bg-brand-50",
  accent: "bg-accent text-ink hover:bg-accent-300",
  outline: "border-2 border-primary text-primary bg-transparent hover:bg-brand-50",
  ghost: "text-muted hover:bg-surface hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function ButtonLink({ href, children, variant = "primary", size = "md", external, className = "", ...rest }: {
  href: string; children: ReactNode; variant?: Variant; size?: Size; external?: boolean; className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  const cls = buttonClass(variant, size, className);
  if (external || /^(https?:|mailto:|tel:|#)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}
