import type { ReactNode } from "react";
import { Link } from "@/lib/i18n/navigation";

type Variant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-md hover:from-brand-700 hover:to-brand-800 hover:shadow-lg",
  secondary: "bg-white text-brand-700 border border-brand-300 hover:bg-brand-50 hover:border-brand-400",
  accent: "bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-md hover:from-accent-600 hover:to-accent-700 hover:shadow-lg",
  outline: "border-2 border-brand-400 text-brand-700 bg-transparent hover:bg-brand-50",
  ghost: "text-neutral-600 hover:bg-neutral-100",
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
