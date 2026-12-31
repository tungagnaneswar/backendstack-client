import Link from "next/link";
import { ArrowUp, BookOpen, CodeXml, Compass, ShieldCheck } from "lucide-react";
import { Wordmark } from "./wordmark";
import { destinations, interviewLinks } from "./navigation";
import brand from "./brand.module.css";
import styles from "./footer.module.css";

const groups = [
  {
    title: "Learn",
    Icon: BookOpen,
    links: [destinations.roadmap, destinations.courses, destinations.project, destinations.articles, destinations.resources],
  },
  {
    title: "Practice",
    Icon: CodeXml,
    links: [{ href: destinations.practice.href, label: "Coding problems" }, destinations.debugging, ...interviewLinks],
  },
  {
    title: "Company",
    Icon: Compass,
    links: [
      { href: "/about", label: "About us" },
      destinations.pricing,
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    Icon: ShieldCheck,
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/cookies", label: "Cookie policy" },
      { href: "/security", label: "Security" },
    ],
  },
];

function CoffeeBreak() {
  return (
    <svg className={styles.cup} aria-hidden="true" viewBox="0 0 100 60" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M38 17c-7-6 6-8 0-14m9 14c-6-5 6-8 1-15m8 15c-5-4 5-7 1-11" />
      <g stroke="var(--ink)" strokeWidth="2">
        <path fill="var(--primary)" d="M17 48h61q-3 8-16 8H33q-13 0-16-8Z" />
        <path fill="var(--gold)" fillRule="evenodd" d="M62 25c24-10 23 18-3 18l1-5c19 0 20-14 2-8Z" />
        <path fill="var(--gold)" d="M27 23q0 19 10 25h20q10-6 10-25Z" />
        <ellipse cx="47" cy="23" rx="20" ry="3" fill="#fff2cd" />
        <path d="m42 32-5 4 5 4m10-8 5 4-5 4m-3-10-4 12" />
      </g>
      <path fill="var(--gold)" stroke="none" d="M14 14q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M84 5q1 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8" />
      <path d="M5 41h6m-3-3v6m78-10h8m-4-4v8" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className={brand.navigation + " " + styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.identity}>
            <Link href="/" aria-label="BackendStack home"><Wordmark /></Link>
            <p>Learn Java and Spring Boot, practice SQL, and prepare for backend interviews.</p>
          </div>
          <nav aria-label="Footer" className={styles.links}>
            {groups.map(({ title, Icon, links }) => (
              <div key={title}>
                <h2><Icon size={18} aria-hidden />{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}><Link href={href}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.divider}><CoffeeBreak /></div>
        <div className={styles.bottom}>
          <small>© {new Date().getFullYear()} BackendStack</small>
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
