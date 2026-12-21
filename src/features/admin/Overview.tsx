"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronRight, CodeXml, Layers3, ShieldCheck, Users } from "lucide-react";
import { useAuth, type User } from "@/shared/context/AuthContext";
import { accountRequest } from "@/shared/context/LearningContext";
import { adminNavigation } from "./navigation";

type Metric = { Metric: string; Total: string | number };
type Collection = { Collection: string; Total: string | number; Published: string | number };
type Event = { Actor: number | null; Action: string; Time: string; Target: string; Type: string };
type Summary = { metrics: Metric[]; content: Collection[]; events: Event[] };

function eventTitle(action: string) {
  if (action === "bootstrap.superadmin") return "Superadmin activated";
  if (action.startsWith("access.")) {
    const [,role,state] = action.split(".");
    return state.startsWith("suspended") ? "Account suspended" : role === "admin" ? "Admin access updated" : "User access updated";
  }
  return { insert: "Created", update: "Updated", delete: "Deleted", trash: "Moved to Trash", restore: "Restored as draft" }[action] ?? action;
}

export function Overview() {
  const { user } = useAuth();
  return user ? <Workspace key={user.id} user={user} /> : null;
}

function Workspace({ user }: { user: User }) {
  const [summary, setSummary] = useState<Summary>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const owner = user.role === "superadmin";
  const links = adminNavigation(user).slice(1);
  const analytics = links.some(item => item.href === "/analytics");
  const content = links.some(item => item.href === "/content");
  const action = links[0];
  useEffect(() => {
    let active = true;
    const account = String(user.id);
    Promise.all([
      analytics ? accountRequest<Metric[]>(account, "/admin/analytics") : [],
      content ? accountRequest<Collection[]>(account, "/admin/content") : [],
      owner ? accountRequest<Event[]>(account, "/admin/audit") : [],
    ]).then(([metrics, content, events]) => {
      if (active) setSummary({ metrics, content, events });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [analytics, content, owner, retry, user.id]);

  const total = (label: string) => summary?.metrics.find(row => row.Metric === label)?.Total;
  const stats = [
    { label: "Accounts", value: total("Accounts"), icon: Users, color: "bg-teal-500/10 text-teal-700 dark:text-teal-300" },
    { label: "Lessons completed", value: total("Completed lessons"), icon: BookOpen, color: "bg-sky-500/10 text-sky-700 dark:text-sky-300" },
    { label: "Practice runs", value: total("Practice runs"), icon: CodeXml, color: "bg-violet-500/10 text-violet-700 dark:text-violet-300" },
    { label: "Submissions", value: total("Practice submissions"), icon: Layers3, color: "bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  ];

  return <>
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-teal-950 to-teal-700 p-6 text-white sm:p-8">
      <svg aria-hidden="true" viewBox="0 0 320 220" className="absolute inset-y-0 right-0 -z-10 hidden h-full max-w-[40%] sm:block">
        {[90,60,30,0].map((offset,i) => <path key={offset} transform={`translate(0 ${offset})`}
          d="M45 65 165 9 285 65 165 121Z" fill="#5eead4" fillOpacity={0.04 + i * .06}
          stroke="#99f6e4" strokeOpacity={.2 + i * .13} strokeWidth="1.5" />)}
        <circle cx="165" cy="65" r="7" fill="#ccfbf1" />
      </svg>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-teal-200">
        <ShieldCheck size={16} />{owner ? "Superadmin" : "Admin"}
      </p>
      <h1 className="mt-3 break-words text-3xl font-bold tracking-tight sm:max-w-[65%] sm:text-4xl">
        Welcome back{user.name?.trim() ? ", " + user.name.trim().split(/\s+/)[0] : ""}
      </h1>
      {action ? <Link href={action.href} className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-950 hover:bg-teal-50">
        {owner ? "Manage access" : action.label}<ArrowUpRight size={16} /></Link>
        : <p className="mt-4 text-sm">Ask a superadmin to assign permissions.</p>}
    </section>
    {failed ? <p role="alert" className="rounded-xl border bg-card p-5">Couldn’t load the overview. <button
      onClick={() => { setFailed(false); setRetry(retry + 1); }} className="underline">Try again</button></p>
      : !summary ? <div className="h-32 animate-pulse rounded-2xl bg-muted" role="status"><span className="sr-only">Loading overview</span></div>
      : <>
        {analytics && <section aria-label="Activity totals" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {stats.map(({label,value,icon:Icon,color}) => <div key={label} className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-muted-foreground">{label}</span>
              <span className={"rounded-xl p-2 " + color}><Icon size={18} /></span>
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{value == null ? "—" : Number(value).toLocaleString()}</p>
          </div>)}
        </section>}
        <div className="grid gap-5 xl:grid-cols-2">
          {content && <section className="rounded-2xl border bg-card p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Published content</h2>
              <Link className="text-sm font-medium hover:underline" href="/content">View library ↗</Link>
            </div>
            <div className="space-y-4">{summary.content.map(row => <div key={row.Collection} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 text-sm">
              <span>{row.Collection}</span>
              <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-teal-600 to-teal-400"
                style={{width: (Number(row.Published) / (Number(row.Total) || 1)) * 100 + "%"}} /></div>
              <span className="min-w-16 text-right tabular-nums">{row.Published} <span className="text-muted-foreground">/ {row.Total}</span></span>
            </div>)}</div>
          </section>}
          {owner && <section className="min-w-0 rounded-2xl border bg-card p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Recent changes</h2>
              <Link className="text-sm font-medium hover:underline" href="/superadmin/audit">Audit log ↗</Link>
            </div>
            {!summary.events.length && <p className="py-5 text-sm text-muted-foreground">No changes recorded yet.</p>}
            <ul className="divide-y">{summary.events.slice(0,5).map((event,index) => <li key={index} className="flex gap-3 py-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-300" />
              <div className="min-w-0 text-sm">
                <p className="font-medium">{eventTitle(event.Action)}</p>
                <p className="mt-1 break-words text-xs text-muted-foreground">{event.Type} #{event.Target} · {new Date(event.Time).toLocaleString()}</p>
              </div>
            </li>)}</ul>
          </section>}
          {!owner && !!links.length && <section className="rounded-2xl border bg-card p-5">
            <h2 className="mb-3 text-lg font-semibold">Admin tools</h2>
            {links.map(({href,label,icon:Icon}) => <Link key={href} href={href} className="flex items-center gap-3 rounded-xl p-3 text-sm font-medium hover:bg-muted">
              <Icon size={18}/>{label}<ChevronRight size={16} className="ml-auto"/></Link>)}
          </section>}
        </div>
      </>}
  </>;
}
