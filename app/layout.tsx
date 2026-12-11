import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, Pinyon_Script } from "next/font/google";
import Link from "next/link";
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
          <footer className="mx-auto max-w-6xl px-5 pb-32 pt-16 md:px-8 md:pb-12">
            <div className="border-t border-cocoa/10 pt-8 text-sm text-cocoa-soft">
              <p className="display text-2xl text-cocoa">
                belly<span className="text-clay">.</span>
              </p>
              {/* Pages that aren't in the main navigation are linked here, so nothing is hidden. */}
              <nav aria-label="More" className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/rituals" className="underline-offset-4 hover:text-cocoa hover:underline">
                  Daily rituals
                </Link>
                <Link href="/reminders" className="underline-offset-4 hover:text-cocoa hover:underline">
                  Reminders
                </Link>
              </nav>
              <p className="mt-4 max-w-xl">{DISCLAIMER}</p>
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
