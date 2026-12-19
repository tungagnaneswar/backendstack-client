import { contactEmails, siteUrl } from "@/shared/constants/site";
import { Metadata } from "next";
import { SectionWrapper, FadeIn } from "@/shared/ui/motion-wrapper";
import { CTASection } from "@/features/home/components/cta";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the Terms of Service for using the BackendStack platform.",
  openGraph: {
    title: "Terms of Service",
    description: "Read the Terms of Service for using the BackendStack platform.",
    url: siteUrl("/terms"),
    siteName: "BackendStack",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service",
    description: "Read the Terms of Service for using the BackendStack platform.",
  },
};

export default function TermsOfServicePage() {
  const lastUpdated = "June 8, 2026";

  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      content: "By accessing or using the BackendStack platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service. These terms apply to all visitors, users, and others who access or use our platform.",
    },
    {
      id: "user-accounts",
      title: "User Accounts",
      content: "When you create an account with us, you must provide accurate, complete, and current information. You are responsible for safeguarding the password that you use to access the platform and for any activities or actions under your password, whether your password is with our platform or a third-party service.",
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use",
      content: "You agree not to use the platform in any way that causes, or may cause, damage to the platform or impairment of the availability or accessibility of the platform. You must not use our platform in any way which is unlawful, illegal, fraudulent, or harmful, or in connection with any unlawful purpose or activity.",
    },
    {
      id: "educational-content",
      title: "Educational Content",
      content: "The educational materials, courses, and resources provided on BackendStack are for informational and learning purposes. While we strive to provide accurate and up-to-date content, we make no guarantees regarding the completeness or accuracy of the educational materials.",
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      content: "The platform and its original content (excluding User Generated Content), features, and functionality are and will remain the exclusive property of BackendStack and its licensors. The platform is protected by copyright, trademark, and other laws of both the United States and foreign countries.",
    },
    {
      id: "user-generated-content",
      title: "User Generated Content",
      content: "Our platform allows you to post, link, store, share, and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the content that you post to the platform, including its legality, reliability, and appropriateness.",
    },
    {
      id: "service-availability",
      title: "Service Availability",
      content: "We strive to ensure our platform is available 24/7, but we do not guarantee uninterrupted access. We may experience hardware, software, or other problems, or need to perform maintenance, resulting in interruptions, delays, or errors.",
    },
    {
      id: "account-suspension",
      title: "Account Suspension",
      content: "We reserve the right to suspend or restrict your access to our platform, with or without notice, if we believe you have violated these Terms or engaged in conduct that is detrimental to our platform or other users.",
    },
    {
      id: "disclaimer",
      title: "Disclaimer of Warranties",
      content: "Your use of the platform is at your sole risk. The platform is provided on an 'AS IS' and 'AS AVAILABLE' basis. The platform is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.",
    },
    {
      id: "limitation-liability",
      title: "Limitation of Liability",
      content: "In no event shall BackendStack, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the platform.",
    },
    {
      id: "termination",
      title: "Termination",
      content: "We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the platform will immediately cease.",
    },
    {
      id: "governing-law",
      title: "Governing Law",
      content: "These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which BackendStack is headquartered, without regard to its conflict of law provisions.",
    },
    {
      id: "contact",
      title: "Contact Information",
      content: <>If you have any questions about these Terms, please contact the <a className="font-medium text-primary underline underline-offset-4" href={"mailto:" + contactEmails.legal}>BackendStack legal team</a>.</>,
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
              Terms of Service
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
                Welcome to BackendStack. These Terms of Service outline the rules and
                regulations for the use of our educational platform. By accessing
                this platform, we assume you accept these terms in full. Do not
                continue to use BackendStack if you do not accept all of the terms and
                conditions stated on this page.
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
