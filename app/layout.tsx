import type { Metadata, Viewport } from "next";
import "@fontsource/yatra-one";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "./globals.css";
import { shop } from "@/lib/shop";

export const metadata: Metadata = {
  title: `${shop.name} | Sarees and fabrics in Wardha`,
  description: `${shop.name}, ${shop.address}. Call ${shop.phoneLabel}.`,
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon.svg", apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Pushpanjali", statusBarStyle: "default" },
  robots: shop.isDemo ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#4A1238", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
