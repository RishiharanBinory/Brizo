import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";

import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Hero heading and paragraph font
const heroSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hero-sans",
  display: "swap",
});

// Hero highlighted heading font
const heroSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hero-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brizo Paradiso Hotel",
  description: "A boutique hotel near Matara, Polhena beach.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${heroSans.variable} ${heroSerif.variable} flex min-h-screen flex-col`}
      >
        {/* Common Navbar */}
        <Navbar />

        {/* Individual page content */}
        <div className="flex-1">
          {children}
        </div>

        {/* Common Footer */}
        <Footer />

      </body>
    </html>
  );
}