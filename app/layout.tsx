import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Expressive display serif for headlines.
const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-display",
  display: "swap",
});

// Handwriting + typewriter faces that shipped with the original site (public/fonts).
const hand = localFont({
  src: "../public/fonts/sophiecomic.regular.ttf",
  variable: "--font-hand",
  display: "swap",
});
const typewriter = localFont({
  src: "../public/fonts/SpecialElite.ttf",
  variable: "--font-type",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hannah Lee · software engineer",
  description:
    "Hannah Lee: USC Computer Science student (Psychology minor) from the Bay Area building mobile apps and full-stack web platforms.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f1e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable} ${typewriter.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll-reveal styles only hide content once we know JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
