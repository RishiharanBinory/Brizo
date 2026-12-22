import type { Metadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
      <body className="flex min-h-screen flex-col">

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