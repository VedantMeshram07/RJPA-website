import Image from "next/image";

/** Sample logo. Replace public/images/logo.svg when the client supplies the real one. */
export function Logo({ className = "", alt }: { className?: string; alt: string }) {
  return <Image src="/images/logo.png" alt={alt} width={48} height={48} priority className={className} />;
}
