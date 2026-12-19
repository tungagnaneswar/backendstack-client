import { siteUrl } from "@/shared/constants/site";
import { Metadata } from "next";
import { SectionWrapper, FadeIn } from "@/shared/ui/motion-wrapper";
import { CTASection } from "@/features/home/components/cta";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Learn how BackendStack uses cookies to improve your experience.",
  openGraph: {
    title: "Cookie Policy",
    description: "Learn how BackendStack uses cookies to improve your experience.",
    url: siteUrl("/cookies"),
    siteName: "BackendStack",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy",
    description: "Learn how BackendStack uses cookies to improve your experience.",
  },
};

export default function CookiePolicyPage() {
  const lastUpdated = "June 8, 2026";

  const sections = [
    {
      id: "what-are-cookies",
      title: "What Cookies Are",
      content: "Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site. At BackendStack, we use cookies to understand how you interact with our platform and to improve your educational experience.",
    },
    {
      id: "essential-cookies",
      title: "Essential Cookies",
      content: "These cookies are strictly necessary to provide you with services available through our platform and to use some of its features. For example, they allow you to log in to secure areas of our platform, maintain your session state, and ensure platform security. Because these cookies are strictly necessary, you cannot refuse them without impacting how our platform functions.",
    },
    {
      id: "analytics-cookies",
      title: "Analytics Cookies",
      content: "We use analytics cookies to collect information about how users navigate and use our platform. These cookies collect data in an aggregated, anonymous form, helping us understand user behavior, identify popular courses or features, and discover where we can improve the learning experience.",
    },
    {
      id: "functional-cookies",
      title: "Functional Cookies",
      content: "Functional cookies allow our platform to remember choices you make when you use our website, such as remembering your login details, language preference, or changes you make to text size and other customizable elements. The purpose of these cookies is to provide you with a more personal experience.",
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      content: "In some special cases, we also use cookies provided by trusted third parties. For example, we use third-party payment processors or customer support chat integrations that may use cookies to function correctly. This policy does not cover the use of cookies by any third parties.",
    },
    {
      id: "managing-cookies",
      title: "Managing Cookies",
      content: "Most web browsers allow you to control cookies through their settings preferences. You can configure your browser to accept all cookies, reject all cookies, or notify you when a cookie is sent. However, if you choose to disable essential cookies, you may not be able to fully experience the interactive features of the BackendStack platform.",
    },
    {
      id: "cookie-retention",
      title: "Cookie Retention",
      content: "The length of time a cookie will stay on your browsing device depends on whether it is a 'persistent' or 'session' cookie. Session cookies will only stay on your device until you stop browsing. Persistent cookies stay on your browsing device until they expire or are deleted.",
    },
    {
      id: "updates",
      title: "Updates to This Policy",
      content: "We may update our Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Please revisit this page regularly to stay informed about our use of cookies and related technologies.",
    },
  ];

  return (
    <>
      <div className="bg-muted/20 pt-32 pb-20 lg:pt-40 lg:pb-28 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Legal
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight mb-6">
              Cookie Policy
            </h1>
            <p className="text-lg text-muted-foreground font-medium">
              Last Updated: {lastUpdated}
            </p>
          </FadeIn>
        </div>
      </div>

      <SectionWrapper className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
            <FadeIn>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                This Cookie Policy explains how BackendStack uses cookies and similar
                technologies to recognize you when you visit our website. It explains
                what these technologies are and why we use them, as well as your rights
                to control our use of them.
              </p>
            </FadeIn>

            <div className="space-y-12">
              {sections.map((section, index) => (
                <FadeIn key={section.id} delay={index * 0.05}>
                  <h2
                    id={section.id}
                    className="text-2xl font-bold text-foreground mb-4 scroll-mt-32"
                  >
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
      
      <CTASection />
    </>
  );
}
