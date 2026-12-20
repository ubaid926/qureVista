import Analytics from "./components/Analytics";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ContactBanner from "./components/ContactBanner";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { siteUrl, live } from "./seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : null,
  robots: { index: live, follow: live },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={geistSans.variable}>
      <body className="antialiased">
        {children}
        <ContactBanner />
        <Footer />
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
