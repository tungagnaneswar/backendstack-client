import Link from "next/link";
import { Wordmark } from "./wordmark";
import { Separator } from "@/shared/ui/separator";

// Architecture ready for future additions:
// - Donations: { href: "/donate", label: "Donate" }
// - Premium Features: { href: "/premium", label: "Premium Features" }
// - BackendStack Pro: { href: "/pro", label: "BackendStack Pro" }
// - Memberships: { href: "/memberships", label: "Memberships" }

const footerLinks = {
  Learn: [
    { href: "/courses", label: "Courses" },
    { href: "/interview-prep", label: "Interview Prep" },
    { href: "/interview-prep/voice", label: "Voice AI Interview Prep" },
    { href: "/articles", label: "Articles" },
    { href: "/resources", label: "Resources" },
  ],
  Community: [
    { href: "/support", label: "Support us" },
    { href: "/feedback", label: "Feedback" },
  ],
  About: [
    { href: "/about", label: "About" },
    { href: "/jobs", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/security", label: "Security" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground relative overflow-hidden transition-colors duration-300">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Subtle background decoration */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 relative">
        {/* Main Footer */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-8 lg:gap-x-7">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2 pr-0 lg:pr-4">
              <Link href="/" className="flex items-center gap-4 mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg w-fit">
                <Wordmark />
              </Link>
              <p className="text-[16px] text-muted-foreground leading-relaxed max-w-[320px] mb-4">
                Free lessons and practical references for Java backend developers.
              </p>

            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="col-span-1">
                <h2 className="text-sm font-bold text-foreground mb-5">
                  {category}
                </h2>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] font-medium text-muted-foreground hover:text-primary hover:translate-x-1.5 inline-block transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 -mx-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col items-center justify-center">
          <p className="text-[14px] text-muted-foreground font-medium text-center">
            © {currentYear} BackendStack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
