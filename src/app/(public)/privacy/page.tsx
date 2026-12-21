import { contactEmails, siteUrl } from "@/shared/constants/site";
import { Metadata } from "next";
import { SectionWrapper, FadeIn } from "@/shared/ui/motion-wrapper";
import { CTASection } from "@/features/home/components/cta";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how BackendStack collects, uses, and protects your data.",
  openGraph: {
    title: "Privacy Policy",
    description: "Learn how BackendStack collects, uses, and protects your data.",
    url: siteUrl("/privacy"),
    siteName: "BackendStack",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "Learn how BackendStack collects, uses, and protects your data.",
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "June 8, 2026";

  const sections = [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      content: "We collect information you provide directly to us when you create an account, update your profile, use our learning tools, or communicate with us. This includes both personal identification information and educational data necessary to provide you with the best learning experience.",
    },
    {
      id: "account-information",
      title: "Account Information",
      content: "When you register, we collect your name, email address, password, educational institution, and role (e.g., student, educator, or administrator). You may also choose to provide additional profile information such as your career interests and academic history.",
    },
    {
      id: "learning-progress-data",
      title: "Learning Progress Data",
      content: "When you sign in, we store your lesson progress, practice drafts and attempts, quiz responses and saved exercises. A lesson that is visible at the five-second check can record one visit per account, lesson and UTC day. Administrators use aggregated reports to identify difficult lessons. Lesson feedback includes the course and lesson names. Guest lesson views do not create these visit records.",
    },
    {
      id: "usage-analytics",
      title: "Usage Analytics",
      content: "We collect standard usage data to understand how our platform is used and to improve our services. This includes device information, IP addresses, browser types, and interaction metrics with various features of our application.",
    },
    {
      id: "cookies-tracking",
      title: "Cookies and Tracking Technologies",
      content: "We use cookies and similar tracking technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. For more details, please review our Cookie Policy.",
    },
    {
      id: "how-we-use",
      title: "How We Use Information",
      content: "We use the collected information to provide, maintain, and improve our platform; to personalize your educational experience; to communicate with you about updates and security alerts; and to protect the integrity of our platform and our users.",
    },
    {
      id: "data-sharing",
      title: "Data Sharing",
      content: "We do not sell your personal information. We may share your data with third-party service providers who assist us in operating our platform, provided they agree to maintain the confidentiality of your information. For students linked to an educational institution, we may share progress data with authorized personnel at your institution.",
    },
    {
      id: "data-retention",
      title: "Data Retention",
      content: "We retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your information to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our policies.",
    },
    {
      id: "user-rights",
      title: "User Rights",
      content: "You have the right to access, update, or delete your personal information. You can manage your account settings directly within the platform or contact our support team for assistance with data portability or erasure requests.",
    },
    {
      id: "childrens-privacy",
      title: "Children's Privacy",
      content: "Our services are designed for higher education students and professionals. We do not knowingly collect personally identifiable information from anyone under the age of 13. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us.",
    },
    {
      id: "policy-updates",
      title: "Policy Updates",
      content: "We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the 'Last Updated' date at the top of this policy.",
    },
    {
      id: "contact-us",
      title: "Contact Us",
      content: <>If you have any questions about this Privacy Policy, please contact the <a className="font-medium text-primary underline underline-offset-4" href={"mailto:" + contactEmails.privacy}>BackendStack privacy team</a>.</>,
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
              Privacy Policy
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
                At BackendStack, we take your privacy seriously. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your
                information when you visit our website or use our educational platform.
                Please read this privacy policy carefully. If you do not agree with
                the terms of this privacy policy, please do not access the site.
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
