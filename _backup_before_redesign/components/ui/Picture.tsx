import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Props = {
  src?: string;
  /** Decorative images pass alt="" */
  alt: string;
  /** Slot name, shown only in development when no image exists. */
  slot?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Fills its parent (parent must be `relative` with an aspect ratio). Never renders a broken image. */
export function Picture({ src, alt, slot, className = "", sizes = "(min-width: 1024px) 33vw, 100vw", priority }: Props) {
  if (!src) {
    return (
      <div
        {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
        className={`absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-primary/10 to-accent/20 text-primary/50 ${className}`}
      >
        <ImageIcon aria-hidden className="h-8 w-8" />
        {process.env.NODE_ENV !== "production" && slot && (
          <span className="text-[11px] font-bold tracking-wider">PLACEHOLDER - {slot}</span>
        )}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      className={`object-cover ${className}`}
    />
  );
}
