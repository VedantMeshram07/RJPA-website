"use client";
import { useEffect } from "react";
import { usePathname } from "@/lib/i18n/navigation";

/**
 * Reveals `.animate-on-scroll` blocks when they enter the viewport.
 * Content is visible by default (CSS only hides it once this component is
 * running), so a script failure can never leave a page blank.
 */
export function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".animate-on-scroll:not(.visible)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );
    root.classList.add("reveal-ready");
    els.forEach((el) => io.observe(el));
    // Safety net: never keep anything hidden for more than 2.5 seconds.
    const t = window.setTimeout(() => els.forEach((el) => el.classList.add("visible")), 2500);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [pathname]);
  return null;
}
