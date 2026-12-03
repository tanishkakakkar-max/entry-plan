import type { Metadata } from "next";
import { BRAND } from "./components/brand";
import { RevealOnScroll, SiteFooter, SiteNav } from "./components/SiteChrome";
import { AskTani } from "./components/Tani";
import "./globals.css";
import "./theme-travel.css";

// Share previews (LinkedIn, iMessage, Slack) use app/opengraph-image.png; icons are app/icon.svg and app/apple-icon.png.
export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: `${BRAND.name} - clear market-entry plans`,
  description: `${BRAND.description} By ${BRAND.author}.`,
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND.name,
    title: `${BRAND.name}: ${BRAND.headline}`,
    description: "Market-entry plans for brands from anywhere, into Japan, Singapore, India and the United States. Built on real research with live sources.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Karla:wght@400;500;600;700&family=Nanum+Pen+Script&display=swap"
        />
      </head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        <AskTani />
        <RevealOnScroll />
      </body>
    </html>
  );
}
