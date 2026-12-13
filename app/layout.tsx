import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Titillium_Web } from "next/font/google";

import { LangSetter } from "@/components/lang-setter";

import "./globals.css";

// UI text runs in Geist for comfortable reading; Titillium Web (formula1.com's
// face) is reserved for display headings, where its angular cuts read as brand.
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const titillium = Titillium_Web({
  subsets: ["latin"],
  variable: "--font-titillium",
  weight: ["400", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  description:
    "Configure and style premium Formula 1 telemetry overlay alerts for Kick, Twitch, and YouTube streams.",
  generator: "Next.js",
  title: "Race Control Studio - Custom Kick Stream Overlay Alerts",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#15151E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${geistSans.variable} ${titillium.variable} ${geistMono.variable}`}
      lang="en"
    >
      <body className="font-sans antialiased">
        <LangSetter />
        {children}
      </body>
    </html>
  );
}
