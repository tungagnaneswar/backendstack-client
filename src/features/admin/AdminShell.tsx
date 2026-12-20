"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowLeft, Menu, PanelLeftClose, PanelLeftOpen, ShieldCheck, X } from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { AccountActions } from "@/shared/components/layout/navbar";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { adminNavigation } from "./navigation";

export function AdminShell({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const path = usePathname();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  if (!user) return null;

  const links = adminNavigation(user);
  const home = links[0].href;
  const role = user.role === "superadmin" ? "Superadmin" : "Admin";
  const current = links.find(link => link.href === path || (path === "/admin" && link.href === home));
  const Toggle = compact ? PanelLeftOpen : PanelLeftClose;

  function sidebar(small: boolean, mobile = false) {
    return <div className="flex h-full flex-col bg-card">
      <div className={"flex h-[72px] shrink-0 items-center border-b " + (small ? "justify-center" : "justify-between px-5")}>
        <Link href={home} aria-label="BackendStack overview" onClick={() => setOpen(false)}><Wordmark compact={small} /></Link>
        {mobile && <SheetClose aria-label="Close navigation" className="p-2"><X size={19} /></SheetClose>}
      </div>
      <nav aria-label="Administration" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-6">
        {!small && <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[.15em] text-muted-foreground">Workspace</p>}
        {links.map(({ href, label, icon: Icon }) => {
          const active = current?.href === href;
          return <Link key={href} href={href} onClick={() => setOpen(false)}
            title={small ? label : undefined} aria-label={label} aria-current={active ? "page" : undefined}
            className={"flex min-h-11 items-center gap-3 rounded-xl text-sm font-medium transition-colors " +
              (small ? "justify-center " : "px-3 ") + (active
                ? "bg-teal-600/10 text-teal-800 dark:bg-teal-400/10 dark:text-teal-300"
                : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <Icon size={19} aria-hidden />{!small && label}
            {!small && active && <span className="ml-auto size-1.5 rounded-full bg-teal-500" />}
          </Link>;
        })}
      </nav>
      <div className="border-t p-3">
        <Link href="/dashboard" aria-label="Back to learning" title="Back to learning"
          className={"flex items-center gap-3 rounded-xl py-3 text-sm font-medium hover:bg-muted " + (small ? "justify-center" : "px-3")}>
          <ArrowLeft size={18} />{!small && "Back to learning"}
        </Link>
      </div>
    </div>;
  }

  return <div className={"min-h-dvh bg-background " + (compact ? "lg:pl-20" : "lg:pl-64")}>
    <aside id="admin-sidebar" className={"fixed inset-y-0 left-0 hidden border-r lg:block " + (compact ? "w-20" : "w-64")}>
      {sidebar(compact)}
    </aside>
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b bg-card/95 px-3 backdrop-blur sm:px-6 lg:h-[72px]">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open admin navigation" className="rounded-lg p-2 hover:bg-muted lg:hidden"><Menu size={20} /></SheetTrigger>
          <SheetContent side="left" showCloseButton={false} className="gap-0 p-0 data-[side=left]:w-[min(19rem,90vw)]">
            <SheetTitle className="sr-only">Administration</SheetTitle>
            {sidebar(false, true)}
          </SheetContent>
        </Sheet>
        <button aria-controls="admin-sidebar" aria-expanded={!compact} aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCompact(!compact)} className="hidden rounded-lg p-2 hover:bg-muted lg:block"><Toggle size={18} /></button>
        <span className="hidden items-center gap-1.5 border-r pr-4 text-sm font-medium text-muted-foreground sm:flex">
          <ShieldCheck size={16} />{role}
        </span>
        <span className="truncate text-sm font-semibold">{current?.label ?? "Restricted"}</span>
      </div>
      <AccountActions key={path} />
    </header>
    <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-7 lg:py-8 xl:px-10">
      {current ? children : <section className="space-y-3 rounded-2xl border bg-card p-6">
        <h1 className="text-xl font-bold">You don’t have access to this section.</h1>
        <Link className="underline" href={home}>Return to overview</Link>
      </section>}
    </main>
  </div>;
}
