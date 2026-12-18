import type { Metadata, Viewport } from "next";
import { Geist, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Revon Global · Free Tanzania Dropshipping Pilot",
  description:
    "Start dropshipping in Tanzania with zero upfront stock—guided step by step for free by Dr Boaz Mkumbo MD and Revon Global. China to Tanzania factory sourcing, quality-check photos, air freight fulfillment, WhatsApp community, and 1-on-1 coaching.",
  openGraph: {
    title: "Revon Global · Free Tanzania Dropshipping Pilot",
    description:
      "100% free Tanzania dropshipping training, private WhatsApp community, and 1-on-1 coaching backed by revonglobal.com.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b4f3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${sourceSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
