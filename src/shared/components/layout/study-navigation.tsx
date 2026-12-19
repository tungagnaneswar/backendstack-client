"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ListOrdered } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";

type StudyItem = { href: string; title: string; completed: boolean };
type ListProps = { items: StudyItem[]; current: number; label: string };

export function StudyList({ items, current, label, close }: ListProps & { close?: () => void }) {
  const list = useRef<HTMLElement>(null);
  const done = items.filter(item => item.completed).length;

  // Reveal the active row within the list without scrolling the reader itself.
  useEffect(() => {
    const viewport = list.current;
    const row = viewport?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!viewport || !row) return;
    viewport.scrollTop = Math.max(0, row.offsetTop - (viewport.clientHeight - row.offsetHeight) / 2);
  }, [current]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-4 px-1">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span>{label}</span>
          <span className="tabular-nums text-muted-foreground">{done} / {items.length} done</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: 100 * done / (items.length || 1) + "%" }} />
        </div>
      </div>
      <nav ref={list} aria-label={label}
        className="relative min-h-0 space-y-1 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
        {items.map(({ href, title, completed }, index) => (
          <Link key={href} href={href} onClick={close} prefetch={false}
            aria-current={current === index ? "page" : undefined}
            className={"flex items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] leading-5 transition-colors " +
              (current === index ? "bg-primary/10 font-semibold text-primary" : "text-foreground/80 hover:bg-muted")}>
            <span className={"grid size-5 shrink-0 place-items-center rounded-md text-[11px] font-semibold tabular-nums " +
              (current === index ? "bg-primary text-primary-foreground" :
                completed ? "bg-primary/10 text-primary" : "border bg-card text-muted-foreground")}>
              {completed ? <><Check size={13} /><span className="sr-only">Completed</span></> : index + 1}
            </span>
            {title}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function StudyDrawer({ title, href, className, ...props }: ListProps & {
  title: string; href: string; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className={"inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-semibold hover:border-primary hover:text-primary " + (className ?? "")}>
        <ListOrdered size={17} aria-hidden />{props.label}
      </SheetTrigger>
      <SheetContent side="left" className="gap-5 bg-card p-5 data-[side=left]:w-[min(23rem,92vw)]">
        <SheetTitle className="pr-9 text-lg font-semibold">{title}</SheetTitle>
        <StudyList {...props} close={close} />
        <Link href={href} onClick={close} className="flex items-center justify-between border-t pt-4 font-semibold text-primary">
          View {title} <ArrowUpRight size={17} />
        </Link>
      </SheetContent>
    </Sheet>
  );
}
