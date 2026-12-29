import {
  LayoutDashboard, House, Info, Flag, MapPinned, GraduationCap, CalendarDays, Bus, BookOpen, Megaphone, Inbox, HandHeart, ScrollText, Settings, CircleHelp, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = { LayoutDashboard, House, Info, Flag, MapPinned, GraduationCap, CalendarDays, Bus, BookOpen, Megaphone, Inbox, HandHeart, ScrollText, Settings };
export function NavIcon({ name }: { name: string }) {
  const C = MAP[name] ?? CircleHelp;
  return <C aria-hidden />;
}
