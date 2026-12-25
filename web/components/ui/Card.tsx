import type { ReactNode } from "react";

type CardVariant = "default" | "elevated" | "interactive";

export function Card({ children, className = "", as: Tag = "div", variant = "default" }: {
  children: ReactNode; className?: string; as?: "div" | "article" | "li"; variant?: CardVariant;
}) {
  const variants = {
    default: "card",
    elevated: "card card-elevated",
    interactive: "card card-interactive",
  };

  return (
    <Tag className={`${variants[variant]} ${className}`}>
      {children}
    </Tag>
  );
}
