import { contactEmails, siteUrl } from "@/shared/constants/site";
import { Metadata } from "next";
import {
  SectionWrapper,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/shared/ui/motion-wrapper";
import { CTASection } from "@/features/home/components/cta";
import {
  Shield,
  Lock,
  Key,
  Server,
  Code,
  Eye,
  AlertTriangle,
  HeartHandshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Security",
  description: "Learn how we keep your educational data secure.",
  openGraph: {
    title: "Security",
    description: "Learn how we keep your educational data secure.",
    url: siteUrl("/security"),
    siteName: "BackendStack",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security",
    description: "Learn how we keep your educational data secure.",
  },
};

const securityFeatures = [
  {
    icon: Lock,
    title: "Data Encryption",
    description:
      "All data is encrypted at rest using AES-256 and in transit using TLS 1.3 to ensure your information remains confidential.",
    color: "indigo",
  },
  {
    icon: Key,
    title: "Access Control",
    description:
      "Strict role-based access control (RBAC) and mandatory MFA for all staff accessing sensitive systems.",
    color: "emerald",
  },
  {
    icon: Server,
    title: "Infrastructure",
    description:
      "Hosted on enterprise-grade cloud providers with automated scaling and daily immutable backups.",
    color: "blue",
  },
  {
    icon: Code,
    title: "Secure Development",
    description:
      "Security is built into our CI/CD pipeline with automated vulnerability scanning and regular code reviews.",
    color: "violet",
  },
];

const colorClasses = {
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-100",
  emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
  blue: "bg-blue-50 text-blue-600 border-blue-100",
  violet: "bg-violet-50 text-violet-600 border-violet-100",
};

export default function SecurityPage() {
  const lastUpdated = "June 8, 2026";

  const sections = [
    {
      icon: Shield,
      title: "Security Overview",
      content:
        "At BackendStack, the security of your educational data is our top priority. We employ industry-standard security measures and best practices to protect the confidentiality, integrity, and availability of our platform.",
    },
    {
      icon: Lock,
      title: "Data Encryption",
      content:
        "We use strong encryption standards to protect your data. Data in transit is encrypted using TLS 1.2 or higher, ensuring secure communication between your browser and our servers. Data at rest, including database backups and sensitive file storage, is encrypted using AES-256 encryption.",
    },
    {
      icon: Key,
      title: "Authentication & Access Control",
      content:
        "We implement robust authentication mechanisms, including support for Single Sign-On (SSO) and Multi-Factor Authentication (MFA). Access to sensitive data is strictly controlled using Role-Based Access Control (RBAC), ensuring users only have access to the data necessary for their role.",
    },
    {
      icon: Server,
      title: "Infrastructure Security",
      content:
        "Our platform is hosted on top-tier cloud infrastructure providers that hold industry certifications like SOC 2 and ISO 27001. We use firewalls, Virtual Private Clouds (VPCs), and strict network segmentation to isolate and protect our backend systems from unauthorized access.",
    },
    {
      icon: Code,
      title: "Secure Development Practices",
      content:
        "Security is integrated into every phase of our software development lifecycle. Our engineering team follows secure coding practices, and we utilize automated tools to scan our codebase for vulnerabilities and outdated dependencies before any code reaches production.",
    },
    {
      icon: Eye,
      title: "Monitoring & Threat Detection",
      content:
        "We continuously monitor our systems for suspicious activity and anomalies. Our logging and alerting infrastructure enables our security team to quickly identify and respond to potential threats or incidents in real-time.",
    },
    {
      icon: AlertTriangle,
      title: "Vulnerability Reporting",
      content:
        "We believe in working closely with the security community. If you are a security researcher and believe you have found a vulnerability in our platform, we encourage you to report it to us immediately. We investigate all legitimate reports and will work to resolve issues swiftly.",
    },
    {
      icon: HeartHandshake,
      title: "Responsible Disclosure",
      content:
        <>Please send all vulnerability reports to the <a className="font-medium text-primary underline underline-offset-4" href={"mailto:" + contactEmails.security}>BackendStack security team</a>. We ask that you do not disclose the vulnerability publicly until we have had a reasonable timeframe to address it. We appreciate your efforts in helping keep BackendStack secure for all learners.</>,
    },
  ];

  return (
    <>
      <div className="bg-slate-900 pt-32 pb-20 lg:pt-40 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-slate-900 to-emerald-500/10 -z-10" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 mb-8 border border-indigo-500/30">
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-6">
              Enterprise-Grade Security
            </h1>
            <p className="text-lg text-slate-300 font-medium max-w-2xl mx-auto">
              Trust is the foundation of our platform. Learn how we protect
              student data, secure our infrastructure, and maintain your privacy.
            </p>
          </FadeIn>
        </div>
      </div>

      <SectionWrapper className="py-20 lg:py-28 bg-muted/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Security at a Glance</h2>
          </div>
          
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            staggerDelay={0.1}
          >
            {securityFeatures.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 h-full text-card-foreground">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${colorClasses[feature.color as keyof typeof colorClasses]} mb-6`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm font-medium">
                    {feature.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionWrapper>

      <SectionWrapper className="py-20 lg:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">Detailed Security Policies</h2>
              <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
            </div>

            {sections.map((section, index) => (
              <FadeIn key={section.title} delay={index * 0.05}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/40">
                      <section.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {section.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {section.content}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </SectionWrapper>
      
      <CTASection />
    </>
  );
}
