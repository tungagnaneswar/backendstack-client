"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import type { PracticeTrack } from "@/features/practice/catalog";
import { AccountActions, Navbar } from "./navbar";
import { currentSection, destinations } from "./navigation";
import { Brand, NavigationDrawer, SideLinks } from "./side-navigation";
import brand from "./brand.module.css";
import sidebar from "./sidebar.module.css";
import { Wordmark } from "./wordmark";

const layouts = ["courses", "roadmap", "practice", "articles", "blog", "resources",
  "dashboard", "interview-prep", "profile", "quizzes"];

// Keep the reading/editor preference separate so expanding a course list
// never takes space away from the editor on the next visit.
const preferences = new Map<string, boolean>();
const event = "backendstack:sidebar";
function subscribe(notify: () => void) {
  window.addEventListener(event, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(event, notify);
    window.removeEventListener("storage", notify);
  };
}

function useCompactSidebar(focus: boolean) {
  const key = focus ? "backendstack.sidebar.focus" : "backendstack.sidebar.browse";
  const compact = useSyncExternalStore(subscribe, () => {
    if (preferences.has(key)) return preferences.get(key)!;
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? focus : saved === "compact";
    } catch { return focus; }
  }, () => focus);

  function toggle() {
    try {
      localStorage.setItem(key, compact ? "full" : "compact");
      preferences.delete(key);
    } catch { preferences.set(key, !compact); }
    window.dispatchEvent(new Event(event));
  }
  return [compact, toggle] as const;
}

function Location({ path, tracks }: { path: string; tracks: PracticeTrack[] }) {
  const section = currentSection(path);
  if (!section) return null;
  const [, , slug] = path.split("/");
  const track = section === destinations.practice && tracks.find(item => item.slug === slug);
  const child = track ? track.label : path === "/interview-prep/voice" ? "Voice interview" : "";
  return (
    <nav aria-label="Current section" className="flex items-center gap-2 text-sm font-medium">
      <Link href={section.href} className={child ? "text-muted-foreground hover:text-primary" : "font-semibold"}>
        {section === destinations.interviews && !slug ? "Question bank" : section.label}
      </Link>
      {child && <><ChevronRight size={15} className="text-muted-foreground" /><span>{child}</span></>}
    </nav>
  );
}

export function LearningFrame({ children, tracks }: { children: ReactNode; tracks: PracticeTrack[] }) {
  const path = usePathname();
  const [, root, , detail] = path.split("/");
  const focus = (root === "courses" || root === "practice") && Boolean(detail);
  const [compact, toggle] = useCompactSidebar(focus);

  if (!layouts.includes(root)) {
    return <><Navbar tracks={tracks} />{children}</>;
  }

  const Toggle = compact ? PanelLeftOpen : PanelLeftClose;
  return (
    <div className={"learning-frame min-h-screen " + (compact ? "rail-compact" : "rail-open")}>
      <aside id="site-sidebar" aria-label="Site sidebar"
        data-compact={compact}
        className={brand.brand + " " + brand.navigation + " " + sidebar.rail + " fixed inset-y-0 left-0 z-40 hidden w-[var(--rail)] flex-col border-r min-[72rem]:flex"}>
        <div className="border-b"><Brand compact={compact} /></div>
        <SideLinks key={root} compact={compact} tracks={tracks} />
        <div className={sidebar.footer}>
          <button
            type="button"
            aria-controls="site-sidebar"
            aria-expanded={!compact}
            aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
            title={compact ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggle}
            className={
              "flex h-10 w-full items-center rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground " +
              (compact ? "justify-center" : "gap-3 px-3")
            }
          >
            <Toggle size={19} aria-hidden />
            {!compact && <span>Collapse sidebar</span>}
          </button>
        </div>
      </aside>
      <header data-slot="navbar-header"
        className={brand.brand + " " + sidebar.top + " fixed inset-x-0 top-0 z-40 border-b min-[72rem]:left-[var(--rail)]"}>
        <div className="flex h-14 items-center justify-between gap-2 px-2 sm:px-5 lg:h-16">
          <div className="flex min-w-0 items-center gap-1 sm:gap-3">
            <NavigationDrawer key={path} tracks={tracks} className="min-[72rem]:hidden" />
            <Link href="/" aria-label="BackendStack home" className="min-[72rem]:hidden">
              <Wordmark />
            </Link>
            <div className="hidden min-[72rem]:block">
              <Location path={path} tracks={tracks} />
            </div>
          </div>
          <AccountActions key={path} />
        </div>
      </header>
      <div className="min-w-0 min-[72rem]:pl-[var(--rail)]">{children}</div>
    </div>
  );
}
