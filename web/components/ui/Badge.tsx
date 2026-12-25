import type { ReactNode } from "react";

const tones = {
  neutral: "bg-white text-muted border-line",
  primary: "bg-brand-100 text-brand-800 border-brand-200",
  accent: "bg-accent-100 text-accent-800 border-accent-200",
  success: "bg-success/10 text-success border-success/30",
  danger: "bg-danger/10 text-danger border-danger/30",
} as const;

export function Badge({ children, tone = "neutral", className = "" }: {
  children: ReactNode; tone?: keyof typeof tones; className?: string;
}) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
