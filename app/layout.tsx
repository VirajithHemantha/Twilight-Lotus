import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { coupleNames } from "@/data/invitation";
import "./globals.css";

export const metadata: Metadata = {
  title: `${coupleNames} · Wedding Invitation`,
  robots: { index: false },
  icons: { icon: "data:," },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#244a3e",
};

/* colours and card pictures used throughout globals.css */
const theme = {
  "--green": "#12372f",
  "--ivory": "#fff9ee",
  "--champ": "#f5dc9a",
  "--blush": "#ffc9dc",
  "--pink": "#e2457f",
  "--gold-text": "#f5dc9a",
  "--page-bg": "#244a3e",
  "--tile-top": 'url("/tile-top.webp")',
  "--tile-mid": 'url("/tile-mid.webp")',
  "--tile-bot": 'url("/tile-bottom.webp")',
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // the scene adds classes to <html> while it runs
    <html lang="en" style={theme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{history.scrollRestoration="manual"}catch(e){}' }} />
        <link rel="preload" as="image" href="/new/ride-first.webp" fetchPriority="high" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/pinyon-script.woff2" crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/cinzel.woff2" crossOrigin="" />
        <link rel="preload" as="image" href="/new/lake-a.webp" />
        <link rel="preload" as="image" href="/new/boat-couple.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
