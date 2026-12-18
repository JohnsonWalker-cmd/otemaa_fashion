import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { business } from "@/content/site";
import "./globals.css";

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
});

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: `${business.name} – Seamstress in ${business.location}`,
  description: `${business.tagline} in ${business.location}, ${business.country}. Custom orders and ready-made clothes – order on WhatsApp.`,
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
