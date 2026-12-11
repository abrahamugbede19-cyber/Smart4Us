import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 1. Updated Metadata for your business
export const metadata: Metadata = {
  title: "Smart4Us Flight — Domestic & International Flight Booking Nigeria",
  description: "Book flights from Lagos, Abuja, Kano, Port Harcourt, Enugu, Uyo and more. Domestic and international flight deals via WhatsApp.",
};

// 2. Changed LayoutProps to standard React types to prevent Vercel build errors
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}