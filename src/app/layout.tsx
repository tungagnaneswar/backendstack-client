import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollManager } from "@/shared/components/layout/ScrollManager";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gnanadhan.com"),
  title: {
    default: "Gnanadhan | The Open Java Ecosystem & Engineering Platform",
    template: "%s | Gnanadhan",
  },
  description:
    "Gnanadhan is the open Java community platform built for learners mastering Core Java & DSA, engineers architecting distributed Spring Boot microservices, and researchers profiling HotSpot JVM internals. 100% free with zero paywalls.",
  keywords: [
    "Java",
    "OpenJDK",
    "Spring Boot",
    "Java 21",
    "JVM Internals",
    "ZGC",
    "Virtual Threads",
    "Project Loom",
    "Data Structures in Java",
    "Microservices",
    "GraalVM",
    "Off-Campus Drives",
    "Java Developer",
    "Java Community",
    "India",
  ],
  authors: [{ name: "Gnanadhan Engineering Community" }],
  creator: "Gnanadhan",
  publisher: "Gnanadhan",
  openGraph: {
    title: "Gnanadhan | The Open Java Ecosystem & Engineering Platform",
    description:
      "From Core Java primitives to high-throughput Spring Boot microservices and HotSpot JVM runtime architecture.",
    url: "https://gnanadhan.com",
    siteName: "Gnanadhan",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gnanadhan | The Open Java Ecosystem & Engineering Platform",
    description:
      "The definitive community destination for Java learners, engineers, and researchers.",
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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('gnanadhan-theme');
                if (stored === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <AppProviders>
          {/* Global Scroll Control */}
          <ScrollManager 
            scrollToTopOnMount={false} 
            scrollToTopOnRouteChange={true} 
            disabledPaths={globalDisabledPaths} 
          />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}



