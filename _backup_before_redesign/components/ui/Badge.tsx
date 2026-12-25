import type { ReactNode } from "react";

const tones = {
  neutral: "bg-surface text-muted border-line",
  primary: "bg-primary/10 text-primary-dark border-primary/20",
  accent: "bg-accent/20 text-[#7a5200] border-accent/40",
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
