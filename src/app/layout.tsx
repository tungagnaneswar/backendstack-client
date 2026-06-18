import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollManager } from "@/shared/components/layout/ScrollManager";
import { JnaniFAB } from "@/shared/ui/ai/JnaniFAB";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gnanadhan.com"),
  title: {
    default: "Gnanadhan | AI Platform for Students & Careers",
    template: "%s | Gnanadhan",
  },
  description:
    "Gnanadhan is an AI-powered educational platform helping students master coding, prepare for careers, and build future-ready skills. Free courses, hands-on learning, and career development tools.",
  keywords: [
    "education",
    "AI",
    "students",
    "colleges",
    "careers",
    "career development",
    "Learn to Code",
    "Java",
    "Python",
    "DSA",
    "EdTech",
    "India",
  ],
  authors: [{ name: "Gnanadhan Team" }],
  creator: "Gnanadhan",
  publisher: "Gnanadhan",
  openGraph: {
    title: "Gnanadhan | AI Platform for Students & Careers",
    description:
      "Modern AI-powered platform for education, career development, and academic excellence.",
    url: "https://gnanadhan.com",
    siteName: "Gnanadhan",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gnanadhan | AI-Powered Learning Platform",
    description:
      "Master the skills for your future career with Gnanadhan's free courses and career prep tools.",
    creator: "@gnanadhan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Define disabled paths outside the component to ensure a stable reference
const globalDisabledPaths: (string | RegExp)[] = [
  // Example: "/search-results", /^\/articles\/.*\/comments/
];

import { AppProviders } from "@/shared/components/providers/AppProviders";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en" className="h-full antialiased">
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-sans">
        <AppProviders>
          {/* Global Scroll Control */}
          <ScrollManager 
            scrollToTopOnMount={false} 
            scrollToTopOnRouteChange={true} 
            disabledPaths={globalDisabledPaths} 
          />
          {children}
          <JnaniFAB />
        </AppProviders>
      </body>
    </html>
  );
}



