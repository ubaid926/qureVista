import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ScrollToTop from "./components/ScrollToTop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const deployUrl = process.env.DEPLOY_PRIME_URL || process.env.URL;

export const metadata: Metadata = {
  metadataBase: deployUrl ? new URL(deployUrl) : undefined,
  title: "Qure Vista — Graphic Design Studio",
  description:
    "We create brand identities, packaging, social media graphics, and marketing materials that give your business a consistent look across print and digital.",
  openGraph: {
    type: "website",
    siteName: "Qure Vista",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
