import type { ReactNode } from "react";

export function Section({ id, title, intro, eyebrow, children, className = "" }: {
  id?: string; title?: ReactNode; intro?: ReactNode; eyebrow?: ReactNode; children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`py-14 lg:py-20 ${className}`}>
      <div className="container-wide">
        {title && (
          <header className="mb-10 max-w-3xl animate-fade-in-up">
            {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
            <h2 id={id ? `${id}-title` : undefined} className="text-3xl sm:text-4xl font-bold text-ink">
              {title}
            </h2>
            {intro && <p className="lead mt-3 max-w-2xl">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
