"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Tooltip } from "@base-ui/react/tooltip";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { useAuth } from "@/shared/context/AuthContext";
import type { PracticeTrack } from "@/features/practice/catalog";
import { Wordmark } from "./wordmark";
import { StackSketch } from "./stack-sketch";
import { InterviewLinks } from "./interview-links";
import { allProblems, currentSection, destinations, interviewLinks, practiceLinks, type NavigationItem as Item } from "./navigation";
import brand from "./brand.module.css";
import styles from "./navbar.module.css";
import sidebar from "./sidebar.module.css";

export function Brand({ compact = false, close }: { compact?: boolean; close?: () => void }) {
  return (
    <Link href="/" onClick={close} aria-label="BackendStack home"
      className={"flex h-14 shrink-0 items-center rounded-lg lg:h-16 " + (compact ? "justify-center" : "px-5")}>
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
    section === destinations.practice ? section.href : null);

  const practice = practiceLinks(tracks);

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
    const selected = section === entry || path === href;
    const expandable = !compact && !!nested?.length;
    const expanded = expandable && open === href;
    const active = selected && !expanded;
    const link = (
      <Link href={href} prefetch={false} onClick={close} aria-label={label}
        aria-current={path === href && !expanded ? "page" : active ? "location" : undefined}
        className={"flex h-10 min-w-0 flex-1 items-center rounded-xl text-sm " +
          (compact ? "justify-center" : "gap-3 px-3")}>
        <Icon size={19} strokeWidth={selected ? 2.15 : 1.8} aria-hidden />
        {!compact && label}
      </Link>
    );
    return (
      <div key={href}>
        <div data-current={active} className={sidebar.row + " flex items-center rounded-xl transition-colors " + (active
          ? "bg-primary/10 font-semibold text-primary"
          : selected ? "font-semibold text-primary hover:bg-muted" : "font-medium text-foreground/80 hover:bg-muted hover:text-foreground")}>
          {compact ? (
            <Tooltip.Root>
              <Tooltip.Trigger render={link} delay={200} />
              <Tooltip.Portal>
                <Tooltip.Positioner side="right" sideOffset={10} className="z-50">
                  <Tooltip.Popup className={sidebar.tip}>{label}</Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          ) : link}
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
            {(entry === destinations.practice ? [allProblems, ...nested] : nested)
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
      <div className={sidebar.scroll + " min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-2 [scrollbar-width:thin] [@media(min-height:54rem)]:space-y-3 [@media(min-height:54rem)]:py-4"}>
        {user && (
          <div className="space-y-1">
            {item(destinations.dashboard)}
          </div>
        )}
        {group("Learn", <>
          {item(destinations.roadmap)}
          {item(destinations.courses)}
          {item(destinations.practice, practice)}
          {user && item(destinations.quizzes)}
        </>)}
        {group("Interview prep", compact ? interviewLinks.map(entry => item(entry)) : <InterviewLinks close={close} />)}
        {group("Explore", <>
          {item(destinations.articles)}
          {item(destinations.resources)}
          {item(destinations.pricing)}
        </>)}
        {!compact && !close && <div className={sidebar.sketch} aria-hidden><StackSketch /></div>}
        {user && <div className={sidebar.personal}>{item(destinations.profile)}</div>}
      </div>
      {close && !user && (
        <div className={styles.drawerActions}>
          <Link href="/login" onClick={close}>Log in</Link>
          <Link className={styles.signup} href="/register" onClick={close}>Sign up <ArrowRight size={16} /></Link>
        </div>
      )}
    </nav>
  );
}

export function NavigationDrawer({ tracks, className }: NavProps & { className?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Open navigation"
        className={"inline-grid size-11 shrink-0 place-items-center rounded-xl hover:bg-muted " + (className ?? "")}>
        <Menu size={21} />
      </SheetTrigger>
      <SheetContent showCloseButton={false} side="left"
        className={brand.brand + " " + brand.navigation + " " + styles.drawer + " gap-0 border-r p-0 data-[side=left]:w-[min(21rem,92vw)]"}>
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <div className="flex items-center justify-between border-b pr-3">
          <Brand close={close} />
          <SheetClose aria-label="Close navigation" className="grid size-11 place-items-center rounded-xl hover:bg-muted">
            <X size={19} />
          </SheetClose>
        </div>
        <SideLinks tracks={tracks} close={close} />
      </SheetContent>
    </Sheet>
  );
}
