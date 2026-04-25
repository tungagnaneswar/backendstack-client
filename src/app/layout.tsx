import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gnanadhan | AI Platform for Students, Schools & Careers",
  description:
    "Modern AI-powered platform for education, career development, institutions and growth. Build the future of learning in India.",
  keywords: [
    "education",
    "AI",
    "students",
    "schools",
    "colleges",
    "careers",
    "career development",
    "India",
    "EdTech",
    "SaaS",
  ],
  authors: [{ name: "Gnanadhan" }],
  openGraph: {
    title: "Gnanadhan | AI Platform for Students, Schools & Careers",
    description:
      "Modern AI-powered platform for education, career development, institutions and growth.",
    type: "website",
    locale: "en_IN",
    siteName: "Gnanadhan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gnanadhan | AI Platform for Students, Schools & Careers",
    description:
      "Modern AI-powered platform for education, career development, institutions and growth.",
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
    // <html lang="en" className="h-full antialiased">
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
