"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight, BookOpen, BookOpenCheck, Boxes, BriefcaseBusiness, ChevronDown,
  CircleHelp, CodeXml, Coffee, Compass, Database, GraduationCap, House, Layers,
  LayoutDashboard, Leaf, ListChecks, Menu, MessageSquareText, Mic, Network, Newspaper,
  UserRound, X, type LucideIcon,
} from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { useAuth } from "@/shared/context/AuthContext";
import type { PracticeTrack } from "@/features/practice/catalog";
import { Wordmark } from "./wordmark";

type Item = { href: string; label: string; icon: LucideIcon };
const trackIcons: Record<string, LucideIcon> = {
  java: Coffee, hibernate: Boxes, "spring-boot": Leaf, dsa: Network, sql: Database,
};

export const destinations = {
  home: { href: "/", label: "Home", icon: House },
  dashboard: { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  courses: { href: "/courses", label: "Courses", icon: GraduationCap },
  practice: { href: "/practice", label: "Practice", icon: CodeXml },
  interviews: { href: "/interview-prep", label: "Interview prep", icon: Mic },
  completed: { href: "/my-articles", label: "Completed lessons", icon: BookOpenCheck },
  quizzes: { href: "/quizzes", label: "Quizzes", icon: ListChecks },
  articles: { href: "/articles", label: "Articles", icon: Newspaper },
  resources: { href: "/resources", label: "Resources", icon: Compass },
  jobs: { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
  profile: { href: "/profile", label: "My profile", icon: UserRound },
  support: { href: "/support", label: "Support", icon: CircleHelp },
  feedback: { href: "/feedback", label: "Feedback", icon: MessageSquareText },
} satisfies Record<string, Item>;

export function currentSection(path: string) {
  const root = "/" + path.split("/")[1];
  if (root === "/careers") return destinations.jobs;
  if (root === "/blog") return destinations.articles;
  return Object.values(destinations).find(item => item.href === root);
}

export function Brand({ compact = false, close }: { compact?: boolean; close?: () => void }) {
  return (
    <Link href="/" onClick={close} aria-label="BackendStack home"
      className={"flex h-16 shrink-0 items-center rounded-lg lg:h-[72px] " + (compact ? "justify-center" : "px-5")}>
      <Wordmark compact={compact} />
    </Link>
  );
}

type NavProps = { tracks: PracticeTrack[]; compact?: boolean; close?: () => void };

export function SideLinks({ tracks, compact = false, close }: NavProps) {
  const path = usePathname();
  const { user } = useAuth();
  const section = currentSection(path);
  const [open, setOpen] = useState<string | null>(() =>
    section === destinations.interviews || section === destinations.practice ? section.href : null);

  const practice = tracks.map(({ slug, label }) => ({
    href: "/practice/" + slug, label, icon: trackIcons[slug] ?? Layers,
  }));
  const interviews = [
    { href: "/interview-prep", label: "Question bank", icon: BookOpen },
    { href: "/interview-prep/voice", label: "Voice interview", icon: Mic },
  ];

  function group(label: string, children: ReactNode) {
    return (
      <section aria-label={label} className="space-y-1">
        {compact ? <div className="mx-2 my-3 border-t" /> :
          <h2 className="px-3 pb-1.5 pt-3 text-[10.5px] font-bold uppercase tracking-[.14em] text-muted-foreground">{label}</h2>}
        {children}
      </section>
    );
  }

  function item(entry: Item, nested?: Item[]) {
    const { href, label, icon: Icon } = entry;
    const selected = section === entry;
    const expandable = !compact && !!nested?.length;
    const expanded = expandable && open === href;
    const active = selected && !expanded;
    return (
      <div key={href}>
        <div className={"flex items-center rounded-xl transition-colors " + (active
          ? "bg-primary/10 font-semibold text-primary"
          : selected ? "font-semibold text-primary hover:bg-muted" : "font-medium text-foreground/80 hover:bg-muted hover:text-foreground")}>
          <Link href={href} prefetch={false} onClick={close} aria-label={label}
            aria-current={path === href && !expanded ? "page" : active ? "location" : undefined}
            title={compact ? label : undefined}
            className={"flex h-10 min-w-0 flex-1 items-center rounded-xl text-sm " +
              (compact ? "justify-center" : "gap-3 px-3")}>
            <Icon size={19} strokeWidth={selected ? 2.15 : 1.8} aria-hidden />
            {!compact && label}
          </Link>
          {expandable && (
            <button type="button" aria-label={label + " links"} aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : href)}
              className="mr-1 grid size-8 place-items-center rounded-lg hover:bg-primary/10">
              <ChevronDown size={15} className={"transition-transform motion-reduce:transition-none " + (expanded ? "rotate-180" : "")} />
            </button>
          )}
        </div>
        {expanded && (
          <div className="ml-[21px] mt-1 space-y-0.5 border-l pl-3">
            {(entry === destinations.practice ? [{ href, label: "All problems", icon: Layers }, ...nested] : nested)
              .map(({ href: to, label: text, icon: ChildIcon }) => {
                const here = path === to || (to !== href && path.startsWith(to + "/"));
                return (
                  <Link key={to} href={to} prefetch={false} onClick={close}
                    aria-current={here ? path === to ? "page" : "location" : undefined}
                    className={"relative flex min-h-8 items-center [@media(min-height:54rem)]:min-h-9 gap-2.5 rounded-lg px-3 py-1.5 text-[13px] transition-colors " +
                      (here ? "bg-primary/10 font-semibold text-primary before:absolute before:-left-[14px] before:h-5 before:w-[3px] before:rounded-full before:bg-primary"
                        : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground")}>
                    <ChildIcon size={16} aria-hidden />{text}
                  </Link>
                );
              })}
          </div>
        )}
      </div>
    );
  }

  return (
    <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-2 [scrollbar-width:thin] [@media(min-height:54rem)]:space-y-3 [@media(min-height:54rem)]:py-4">
        <div className="space-y-1">
          {item(destinations.home)}
          {user && item(destinations.dashboard)}
        </div>
        {group("Learn", <>
          {item(destinations.courses)}
          {item(destinations.practice, practice)}
          {item(destinations.interviews, interviews)}
          {user && item(destinations.quizzes)}
        </>)}
        {group("Explore", <>
          {item(destinations.articles)}
          {item(destinations.resources)}
          {item(destinations.jobs)}
        </>)}
        {user && group("Personal", <>
          {item(destinations.completed)}
          {item(destinations.profile)}
        </>)}
      </div>
      <div className="mx-3 space-y-0.5 border-t py-2">
        {item(destinations.support)}
        {item(destinations.feedback)}
        {close && !user && (
          <Link className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground"
            href="/register" onClick={close}>Sign up <ArrowUpRight size={16} /></Link>
        )}
      </div>
    </nav>
  );
}

export function NavigationDrawer({ tracks, className }: NavProps & { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Open navigation"
        className={"inline-grid size-10 shrink-0 place-items-center rounded-xl hover:bg-muted " + (className ?? "")}>
        <Menu size={21} />
      </SheetTrigger>
      <SheetContent showCloseButton={false} side="left"
        className="gap-0 border-r bg-card p-0 data-[side=left]:w-[min(20rem,88vw)]">
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <div className="flex items-center justify-between border-b pr-3">
          <Brand close={close} />
          <SheetClose aria-label="Close navigation" className="grid size-9 place-items-center rounded-xl hover:bg-muted">
            <X size={19} />
          </SheetClose>
        </div>
        <SideLinks tracks={tracks} close={close} />
      </SheetContent>
    </Sheet>
  );
}
