import { browserKeys, legacyKeys } from "@/shared/constants/storage";
import { siteUrl } from "@/shared/constants/site";
import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/shared/components/providers/AppProviders";
import { ScrollManager } from "@/shared/components/layout/ScrollManager";

const description = "Learn Java backend development with free lessons on the JVM, object-oriented programming, concurrency, SQL and system design.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl("/")),
  title: { default: "BackendStack | Java Backend Community", template: "%s | BackendStack" },
  description,
  openGraph: {
    title: "BackendStack | Java Backend Community", description, siteName: "BackendStack",
    locale: "en_IN", type: "website",
  },
  twitter: { card: "summary", title: "BackendStack | Java Backend Community", description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('${browserKeys.theme}') ?? localStorage.getItem('${legacyKeys[browserKeys.theme]}');
                if (stored === 'light' || (!stored && !matchMedia('(prefers-color-scheme: dark)').matches)) {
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
          />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}



