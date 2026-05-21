import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JPLC — Enterprise Coffee Ecosystem",
  description:
    "A vertically integrated enterprise coffee ecosystem — specialty coffee infrastructure, R&D, engineering, manufacturing, and hospitality solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-warm-beige text-maroon antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
