import { notFound } from "next/navigation";
import { IMAGE_SLOTS } from "@/lib/data/site-image-slots";
import { getSiteImages } from "@/lib/data/content";
import { saveImagesAction } from "@/app/admin/actions";
import { isDbWritable } from "@/lib/db/sqlite";
import { PageHead } from "@/components/admin/PageHead";
import { ImageSlots } from "@/components/admin/ImageSlots";

const TITLES: Record<string, string> = { home: "Home page pictures", about: "About page pictures" };

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  return { title: TITLES[(await params).page] ?? "Not found" };
}

export default async function ImagesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const slots = IMAGE_SLOTS.filter((s) => s.page === page);
  if (!slots.length) notFound();
  const current = await getSiteImages();
  const view = page === "home" ? "/en" : `/en/${page}`;
  return (
    <>
      <PageHead title={TITLES[page]} blurb="Swap any picture shown on this page. Choose one from the library or upload a new one. “Use original” brings back the first picture." usedOn={`${page === "home" ? "Home" : "About"} page`} viewHref={view} crumbs={[{ label: "Pictures" }, { label: TITLES[page] }]} />
      <ImageSlots slots={slots.map((s) => ({ key: s.key, label: s.label, hint: s.hint, fallback: s.fallback, current: current[s.key]?.src ?? s.fallback }))} action={saveImagesAction.bind(null, page)} readOnly={!isDbWritable()} />
    </>
  );
}
