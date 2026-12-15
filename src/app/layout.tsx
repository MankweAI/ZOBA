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
  title: "ZOBA — OTA Rate-Parity Protection & Managed Takedowns for SA Hotels",
  description:
    "Detect uncontracted OTAs and rogue wholesale bedbanks undercutting your direct website on Google Hotels, trace the leaking supplier, and execute the takedown—with zero PMS logins.",
  openGraph: {
    type: "website",
    url: "https://zoba.co.za",
    siteName: "ZOBA",
    title: "ZOBA — OTA Rate-Parity Protection for South African Hotels & Lodges",
    description:
      "Stop third-party wholesalers from undercutting your direct website on Google Hotels—we trace the leak and handle the takedown with zero PMS logins.",
    images: [
      {
        url: "/hero-zoba-hotel.jpg",
        width: 1500,
        height: 1000,
        alt: "ZOBA — OTA Rate-Parity Protection for South African Hotels & Lodges",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZOBA — OTA Rate-Parity Protection for SA Hotels",
    description:
      "Catch rogue OTAs undercutting your direct rate on Google Hotels, unmask the leaking bedbank, and shut down the leak—with zero PMS logins.",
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
