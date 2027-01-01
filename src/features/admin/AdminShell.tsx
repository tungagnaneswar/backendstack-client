"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowLeft, CalendarDays, ChevronRight, Menu, PanelLeftClose, PanelLeftOpen, ShieldCheck, X } from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { AccountActions } from "@/shared/components/layout/navbar";
import { Wordmark } from "@/shared/components/layout/wordmark";
import brand from "@/shared/components/layout/brand.module.css";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { adminNavigation } from "./navigation";
import css from "./admin.module.css";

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
  const groups = [
    { name: "Management", items: links.filter(link => [home, "/users", "/content"].includes(link.href)) },
    { name: "Reports", items: links.filter(link => ["/analytics", "/admin/billing", "/superadmin/audit"].includes(link.href)) },
  ];

  function sidebar(small: boolean, mobile = false) {
    return <div className={brand.navigation + " " + css.rail} data-compact={small}>
      <div className="flex h-16 shrink-0 items-center justify-between border-b px-5">
        <Link className="flex" href={home} aria-label="BackendStack home" onClick={() => setOpen(false)}>
          <Wordmark compact={small} />
        </Link>
        {mobile && <SheetClose aria-label="Close navigation" className="p-2"><X size={19} /></SheetClose>}
      </div>
      <nav aria-label="Administration" className="min-h-0 flex-1 overflow-y-auto">
        {groups.map(group => group.items.length ? <section aria-label={group.name} key={group.name}>
          {!small && <h2>{group.name}</h2>}
          {group.items.map(({href, label, icon: Icon}) =>
            <Link key={href} href={href} onClick={() => setOpen(false)}
              title={small ? label : undefined} aria-label={label} aria-current={current?.href === href ? "page" : undefined}
              className={css.navLink}>
              <Icon size={18} aria-hidden />{!small && label}
            </Link>)}
        </section> : null)}
      </nav>
      <footer className="border-t p-3">
        <Link href="/dashboard" aria-label="Back to learning" title="Back to learning" className={css.navLink}>
          <ArrowLeft size={18} />{!small && "Back to learning"}
        </Link>
        {!mobile && <button aria-controls="admin-sidebar" aria-expanded={!compact}
          aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} title={compact ? "Expand sidebar" : undefined}
          onClick={() => setCompact(!compact)} className={css.navLink}>
          <Toggle size={18} />{!compact && "Collapse sidebar"}
        </button>}
      </footer>
    </div>;
  }

  return <div className={css.shell + (compact ? " lg:pl-[78px]" : " lg:pl-60")}>
    <aside id="admin-sidebar" className={"fixed inset-y-0 left-0 hidden lg:block " + (compact ? "w-[78px]" : "w-60")}>
      {sidebar(compact)}
    </aside>
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b bg-card px-3 sm:px-7 xl:px-10">
      <div className="flex min-w-0 items-center gap-2 text-sm font-semibold">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open admin navigation" className="rounded-lg p-2 hover:bg-muted lg:hidden"><Menu size={20} /></SheetTrigger>
          <SheetContent side="left" showCloseButton={false} className="gap-0 border-0 p-0 data-[side=left]:w-[min(19rem,90vw)]">
            <SheetTitle className="sr-only">Administration</SheetTitle>
            {sidebar(false, true)}
          </SheetContent>
        </Sheet>
        <span className="flex items-center gap-2 text-muted-foreground"><ShieldCheck size={17} />{role}</span>
        <ChevronRight size={15} className="hidden text-muted-foreground sm:block" />
        <span className="hidden truncate sm:block">{current?.label ?? "Restricted"}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 border-r py-1 pr-5 text-[13px] font-medium text-muted-foreground md:flex">
          <CalendarDays size={15} />{new Date().toLocaleDateString("en-GB", {weekday:"short", day:"numeric", month:"short", year:"numeric"})}
        </span>
        <AccountActions key={path} />
      </div>
    </header>
    <main key={user.id} className="mx-auto max-w-[1440px] space-y-5 px-4 py-6 sm:px-7 lg:py-8 xl:px-10">
      {current ? children : <section className={css.panel + " space-y-3 p-6"}>
        <h1 className="text-xl font-bold">You don’t have access to this section.</h1>
        <Link className="underline" href={home}>Return to overview</Link>
      </section>}
    </main>
  </div>;
}
