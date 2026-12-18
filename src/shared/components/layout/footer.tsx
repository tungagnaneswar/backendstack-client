import Link from "next/link";
import { Separator } from "@/shared/ui/separator";

// Architecture ready for future additions:
// - Donations: { href: "/donate", label: "Donate" }
// - Premium Features: { href: "/premium", label: "Premium Features" }
// - Gnanadhan Pro: { href: "/pro", label: "Gnanadhan Pro" }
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
    { href: "/support", label: "Support Gnanadhan ❤️" },
    { href: "/feedback", label: "Feedback" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/jobs", label: "Jobs & Careers" },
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

      <div className="container-page relative">
        {/* Main Footer */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-8 lg:gap-x-12 xl:gap-x-16">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2 pr-0 lg:pr-12">
              <Link href="/" className="flex items-center gap-4 mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg w-fit">
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm group-hover:scale-105 transition-all duration-300">
                  <span className="font-black text-2xl tracking-tighter">G</span>
                </div>
                <span className="font-extrabold text-[24px] tracking-tight text-foreground">
                  Gnana<span className="text-primary">dhan</span>
                </span>
              </Link>
              <p className="text-[16px] text-muted-foreground leading-relaxed max-w-[320px] mb-8 font-medium">
                The modern learning platform for developers, students, and future engineers.
              </p>
              <div className="flex items-center gap-5">
                {[
                  { label: "Twitter", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", hoverColor: "hover:text-sky-400" },
                  { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", hoverColor: "hover:text-blue-400" },
                  { label: "GitHub", path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12", hoverColor: "hover:text-primary" }
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className={`text-muted-foreground/60 ${social.hoverColor} transition-all duration-300 ease-out transform hover:-translate-y-1.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 -m-1`}
                    aria-label={social.label}
                  >
                    <svg className="w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="col-span-1">
                <h2 className="text-[14px] font-extrabold text-foreground uppercase tracking-[0.15em] mb-5">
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
            © {currentYear} Gnanadhan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
