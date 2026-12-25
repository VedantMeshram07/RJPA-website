import type { ReactNode } from "react";

export function Section({ id, title, intro, children, className = "" }: {
  id?: string; title?: ReactNode; intro?: ReactNode; children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`py-16 lg:py-24 ${className}`}>
      <div className="container-wide">
        {title && (
          <header className="mb-12 max-w-3xl mx-auto text-center animate-fade-in-up">
            <h2 id={id ? `${id}-title` : undefined} className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              {title}
            </h2>
            <div className="divider divider-center mb-6" />
            {intro && <p className="lead text-neutral-600 max-w-2xl mx-auto">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
