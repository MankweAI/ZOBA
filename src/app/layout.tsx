import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zoba.co.za"),
  title: "ZOBA — Stop Price Aggregators & Leaked Wholesale Discounts for SA Hotels",
  description:
    "Price aggregators intercept your guests with leaked B2B wholesale rates on Google. We trace the leaking bedbank feed, enforce compliance, and keep leaks closed—with zero PMS logins.",
  openGraph: {
    type: "website",
    url: "https://zoba.co.za",
    siteName: "ZOBA",
    title: "ZOBA — Stop Price Aggregators & Wholesale Rate Leaks for SA Hotels",
    description:
      "Price aggregators intercept your guests with leaked wholesale rates. We trace the leaking bedbank feed and close the leaks at source—with zero PMS logins.",
    images: [
      {
        url: "/hero-zoba-hotel.jpg",
        width: 1500,
        height: 1000,
        alt: "ZOBA — Wholesale Rate-Leak Protection for South African Hotels & Lodges",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZOBA — Stop Price Aggregators & Wholesale Rate Leaks for SA Hotels",
    description:
      "Stop price aggregators from intercepting guests with leaked B2B wholesale discounts—we trace the bedbank source and keep leaks closed with zero PMS logins.",
    images: ["/hero-zoba-hotel.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
