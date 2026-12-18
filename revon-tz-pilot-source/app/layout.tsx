import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Revon Global · Free Tanzania Dropshipping Pilot",
  description:
    "Start dropshipping in Tanzania with zero upfront stock—guided step by step for free by Dr Boaz Mkumbo MD and Revon Global. China to Tanzania factory sourcing, quality-check photos, mobile money/bank/card wallet, air freight fulfillment, private WhatsApp community, and 1-on-1 coaching.",
  openGraph: {
    title: "Revon Global · Free Tanzania Dropshipping Pilot",
    description:
      "100% free Tanzania dropshipping training, private WhatsApp community, and personal 1-on-1 coaching backed by revonglobal.com.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111]">{children}</body>
    </html>
  );
}
