import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gnanadhan | AI Platform for Students, Schools & Careers",
  description:
    "Modern AI-powered platform for education, placements, institutions and growth. Build the future of learning in India.",
  keywords: [
    "education",
    "AI",
    "students",
    "schools",
    "colleges",
    "placements",
    "India",
    "EdTech",
    "SaaS",
  ],
  authors: [{ name: "Gnanadhan" }],
  openGraph: {
    title: "Gnanadhan | AI Platform for Students, Schools & Careers",
    description:
      "Modern AI-powered platform for education, placements, institutions and growth.",
    type: "website",
    locale: "en_IN",
    siteName: "Gnanadhan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gnanadhan | AI Platform for Students, Schools & Careers",
    description:
      "Modern AI-powered platform for education, placements, institutions and growth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
