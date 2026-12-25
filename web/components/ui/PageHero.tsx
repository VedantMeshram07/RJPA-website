import type { ReactNode } from "react";

export function PageHero({ title, intro, kicker, children }: {
  title: string; intro?: string; kicker?: string; children?: ReactNode;
}) {
  return (
    <div className="bg-primary text-white">
      <div className="container-wide py-12 sm:py-16">
        {kicker && <p className="mb-2 text-sm font-bold tracking-wide text-accent-300">{kicker}</p>}
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-brand-100">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
