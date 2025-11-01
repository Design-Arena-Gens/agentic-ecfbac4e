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

export const metadata: Metadata = {
  title: "Layercake Blog Agent",
  description:
    "Generate production-ready blog outlines, drafts, SEO, and distribution assets from a single brief.",
  icons: {
    icon: "/favicon.ico",
  },
  metadataBase: new URL("https://agentic-ecfbac4e.vercel.app"),
  openGraph: {
    title: "Layercake Blog Agent",
    description:
      "Ship content faster with an automation agent that crafts outlines, drafts, and launch assets in one run.",
    url: "https://agentic-ecfbac4e.vercel.app",
    siteName: "Layercake Blog Agent",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Layercake Blog Agent",
    description:
      "Craft production-ready blog packages using a single, strategist-grade brief.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
