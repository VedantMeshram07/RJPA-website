import type { ReactNode } from "react";

export function PageHero({ title, intro, kicker, children }: {
  title: string; intro?: string; kicker?: string; children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white">
      <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-page relative py-12 sm:py-16">
        {kicker && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">{kicker}</p>}
        <h1 className="max-w-3xl text-[1.75rem] font-bold leading-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
