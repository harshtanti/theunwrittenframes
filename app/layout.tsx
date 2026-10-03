import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theunwrittenframes.in"),
  title: {
    default: "The Unwritten Frames | Luxury Wedding Photography & Films",
    template: "%s | The Unwritten Frames",
  },
  description:
    "The Unwritten Frames is a luxury wedding photography & film studio crafting candid, editorial, cinematic stories across India and worldwide.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "The Unwritten Frames | Luxury Wedding Photography & Films",
    description:
      "Stories that were never written, only felt. Candid wedding photography & cinematic films.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
