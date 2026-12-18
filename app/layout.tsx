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
  metadataBase: new URL("https://pilot.revonglobal.com"),
  title: "Revon Global · Free Tanzania Dropshipping Pilot",
  description:
    "Join the 100% free Revon Global Tanzania dropshipping pilot. Sell verified in-stock products sourced from China to Tanzania, use real product photos and video, and fulfill orders without buying bulk stock. $0 to join.",
  openGraph: {
    title: "Revon Global · Free Tanzania Dropshipping Pilot",
    description:
      "100% free Tanzania dropshipping pilot from Revon Global. Verified in-stock products, real photos and video, and China to Tanzania in-stock fulfillment. $0 to join.",
    type: "website",
    url: "https://pilot.revonglobal.com",
    siteName: "Revon Global",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Revon Global",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revon Global · Free Tanzania Dropshipping Pilot",
    description:
      "100% free Tanzania dropshipping pilot from Revon Global. Verified in-stock products, real photos and video, and China to Tanzania in-stock fulfillment.",
    images: ["/assets/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f4ef] text-[#1c1c1c]">{children}</body>
    </html>
  );
}
