import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import { Navbar } from "@/components/sections/Navbar";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-outfit",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Heaven Lounge & Bar | Ranchi's Premium Rooftop Destination",
  description:
    "Elevate Your Night. Sip. Vibe. Repeat. Ranchi's premium rooftop lounge with chef-curated multicuisine, craft cocktails, DJ nights, and live bands.",
  keywords: ["Heaven Lounge", "Ranchi", "rooftop bar", "lounge", "nightlife"],
  openGraph: {
    title: "Heaven Lounge & Bar | Ranchi",
    description: "Elevate Your Night. Sip. Vibe. Repeat.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${dmSans.variable} antialiased font-sans`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
