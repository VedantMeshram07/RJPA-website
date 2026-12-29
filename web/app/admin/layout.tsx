import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "../globals.css";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "RJPA Admin", template: "%s · RJPA Admin" },
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.svg" },
};
export const viewport: Viewport = { themeColor: "#14224f", width: "device-width", initialScale: 1 };

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="adm">{children}</body>
    </html>
  );
}
