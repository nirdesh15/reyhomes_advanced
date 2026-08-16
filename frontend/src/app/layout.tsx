/**
 * REPLACE your src/app/layout.tsx body so Navbar/Footer are not always shown.
 * Key change: use SiteChrome instead of hardcoding Navbar + Footer.
 */
import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

import LuxuryCursor from "@/components/common/LuxuryCursor";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ThemeProvider } from "@/context/ThemeContext";
import SiteChrome from "@/components/SiteChrome";

import { getDesigns } from "@/lib/api/designs";
import { getPackages } from "@/lib/api/packages";
import { getInclusions } from "@/lib/api/inclusions";
import { getSiteSettings } from "@/lib/api/settings";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ReyHomes | Luxury Homes & Land",
  description: "Bespoke house & land packages and luxury residences.",
  icons: { icon: "/favicon.ico" },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [designs, packages, inclusions, settings] = await Promise.all([
    getDesigns(),
    getPackages(),
    getInclusions(),
    getSiteSettings(),
  ]);

  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('reyhomes_theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.add(t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body className="bg-[var(--theme-bg,#07080a)] text-[var(--theme-fg,#fbf7e6)] antialiased overflow-x-hidden font-sans">
        <LuxuryCursor />
        <ThemeProvider>
          <AuthProvider>
            <WishlistProvider>
              <SiteChrome
                designs={designs}
                packages={packages}
                inclusions={inclusions}
                settings={settings}
              >
                {children}
              </SiteChrome>
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
