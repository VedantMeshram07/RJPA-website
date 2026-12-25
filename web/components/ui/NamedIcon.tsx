import type { ReactNode } from "react";
import {
  Armchair, BookOpen, ClipboardCheck, Compass, HandHeart, Library, MonitorPlay,
  NotebookPen, Receipt, Users, Wifi, HelpingHand, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  armchair: Armchair,
  "book-open": BookOpen,
  "clipboard-check": ClipboardCheck,
  compass: Compass,
  "hand-heart": HandHeart,
  library: Library,
  "monitor-play": MonitorPlay,
  "notebook-pen": NotebookPen,
  receipt: Receipt,
  users: Users,
  wifi: Wifi,
};

export function NamedIcon({ name, className }: { name: string; className?: string }): ReactNode {
  const Cmp = icons[name] ?? HelpingHand;
  return <Cmp aria-hidden className={className} />;
}
