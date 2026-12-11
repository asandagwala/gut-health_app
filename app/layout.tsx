import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { Header, TabBar } from "@/components/Navigation";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";
import { ServiceWorker } from "@/components/ServiceWorker";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { BRAND, DISCLAIMER } from "@/lib/brand";

/*
  Fonts, chosen from the mood board:
  - Bodoni Moda: a high-contrast editorial serif for headings (close to "Lumière").
  - Jost: a clean, airy sans for reading (close to "Aura").
  - Pinyon Script: a signature script, used once on the home page as a flourish.
  next/font downloads them at build time and serves them from our own site,
  so visitors' browsers never contact Google.
*/
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${BRAND.name} Gentle gut care`, template: `%s · ${BRAND.name}` },
  description: BRAND.description,
  applicationName: BRAND.name,
  appleWebApp: { capable: true, title: BRAND.shortName, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f6f1ea",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the design use the full screen on phones with notches
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${bodoni.variable} ${jost.variable} ${pinyon.variable}`}>
      <body className="antialiased">
        {/* Lets keyboard users jump straight past the navigation. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-porcelain focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <ConvexClientProvider>
          <Header />
          <main id="main" className="pb-safe">
            {children}
          </main>
          {/* A quiet footer: just the medical disclaimer under a fine rule. The wordmark is
              already in the header, so it isn't repeated here. The large bottom padding on
              phones keeps the text clear of the floating tab bar. */}
          <footer className="mx-auto max-w-6xl px-5 pb-28 pt-8 md:px-8 md:pb-8">
            <div className="border-t border-cocoa/10 pt-5 text-sm text-cocoa-soft">
              <p className="max-w-xl">{DISCLAIMER}</p>
            </div>
          </footer>
          <TabBar />
        </ConvexClientProvider>
        <ServiceWorker />
        {/* Eases sections into view as you scroll. */}
        <RevealObserver />
      </body>
    </html>
  );
}
