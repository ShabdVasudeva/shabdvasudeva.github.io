import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { DATA } from "@/data/portfolio";
import { jsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const title = `${DATA.name} | ${DATA.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title,
  description: DATA.description,
  authors: [{ name: DATA.name, url: `https://github.com/${DATA.github}` }],
  keywords: ["Shabd Vasudeva", "Android developer", "embedded systems", "reverse engineering", "APW Labs"],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { type: "website", url: `${SITE_URL}/`, siteName: DATA.name, title, description: DATA.description },
  twitter: { card: "summary", title, description: DATA.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Runs before first paint: dark unless the visitor chose light.
const themeScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("theme")}catch(e){}d.dataset.theme=t==="light"?"light":"dark";d.classList.add("js")})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
