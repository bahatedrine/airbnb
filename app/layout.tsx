import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kampala Elite Stays — Premium Short-Term Rentals in Kampala",
  description:
    "Experience luxury living in Kampala. Premium furnished apartments & villas across Kampala's finest neighborhoods. Book your stay today.",
  openGraph: {
    title: "Kampala Elite Stays — Premium Short-Term Rentals",
    description:
      "Premium furnished apartments & villas across Kampala's finest neighborhoods.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased font-body bg-bg text-text`}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
