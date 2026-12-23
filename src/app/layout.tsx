import type { Metadata, Viewport } from "next";
import { Big_Shoulders, JetBrains_Mono, Mukta } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE } from "@/data/site";
import { DESCRIPTION } from "@/lib/seo";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], adjustFontFallback: false, variable: "--font-shoulders" });
const sans = Mukta({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-mukta" });
// Only used for small code labels, so it is not preloaded.
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Web Developer & UI/UX Designer in Nepal`, template: `%s — ${SITE.name}` },
  description: DESCRIPTION,
  authors: [{ name: SITE.name, url: SITE.url }],
  // Pages must not set `openGraph` themselves: it would replace this and drop the share image.
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2b0508" };

// Runs before first paint so a saved light theme does not flash dark.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${code.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 bg-bg focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:border focus:border-accent focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
