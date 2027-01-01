"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FilePenLine, FilePlus2, RotateCcw, ShieldCheck, Trash2, UserRoundCog } from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { ReportState, SearchField, useReport } from "./reports";
import css from "./admin.module.css";

type Event = { Actor: string | null; Action: string; Time: string; Target: string | null; Type: string };

function actionLabel(action: string) {
  if (action === "bootstrap.superadmin") return "Superadmin activated";
  if (action.startsWith("access.")) {
    const [,role,state] = action.split(".");
    return state?.startsWith("suspended") ? "Account suspended" : role === "admin" ? "Admin access updated" : "User access updated";
  }
  return { insert: "Created", update: "Updated", delete: "Deleted", trash: "Moved to trash", restore: "Restored as draft" }[action] ?? action;
}

function EventRow({ event, preview }: {event: Event; preview: boolean}) {
  const { user } = useAuth();
  const Icon = { insert: FilePlus2, update: FilePenLine, delete: Trash2, trash: Trash2, restore: RotateCcw }[event.Action]
    ?? (event.Action.startsWith("access.") ? UserRoundCog : ShieldCheck);
  const date = new Date(event.Time);
  const actor = preview && event.Actor === user?.id ? "You" : event.Actor || "—";
  return <tr>
    <td>
      <div className="flex items-center gap-3 font-semibold">
        <Icon size={17} className="hidden shrink-0 text-primary sm:block" />
        <div className="min-w-0 [overflow-wrap:anywhere]" title={event.Action}>
          {actionLabel(event.Action)}
          <p className="text-xs font-normal text-muted-foreground md:hidden">{event.Type}</p>
          {!preview && event.Action.startsWith("access.") && <p className="mt-1 hidden font-mono text-xs font-normal text-muted-foreground sm:block">{event.Action}</p>}
        </div>
      </div>
      {!preview && <details className="mt-1 text-xs sm:hidden">
        <summary className="py-1 font-medium text-primary">Details</summary>
        <dl className="space-y-1 text-muted-foreground [overflow-wrap:anywhere]">
          <div><dt className="font-semibold">Action</dt><dd>{event.Action}</dd></div>
          <div><dt className="font-semibold">Target</dt><dd>{event.Target ?? "—"}</dd></div>
          <div><dt className="font-semibold">Actor</dt><dd>{actor}</dd></div>
        </dl>
      </details>}
    </td>
    <td className="hidden capitalize md:table-cell">{event.Type.replaceAll("_"," ")}</td>
    <td className="hidden sm:table-cell">
      <div title={event.Target ?? undefined} className={preview ? "max-w-40 truncate" : "text-xs [overflow-wrap:anywhere]"}>{event.Target ?? "—"}</div>
    </td>
    <td className="hidden sm:table-cell"><div title={event.Actor ?? undefined}
      className={preview ? "max-w-32 truncate" : "text-xs [overflow-wrap:anywhere]"}>{actor}</div></td>
    <td className="text-right text-[13px] whitespace-nowrap text-muted-foreground">
      <time dateTime={event.Time} title={date.toLocaleString()}>{date.toLocaleDateString("en-GB", {day:"numeric", month:"short", year:"numeric"})}
        <span className="block xl:ml-2 xl:inline">{date.toLocaleTimeString("en-GB", {hour:"2-digit", minute:"2-digit"})}</span>
      </time>
    </td>
  </tr>;
}

export function AuditLog({ preview = false }: {preview?: boolean}) {
  const report = useReport<Event[]>("/admin/audit");
  const [query, setQuery] = useState("");
  const events = preview ? report.data?.slice(0,5) : report.data?.filter(row =>
    [...Object.values(row),actionLabel(row.Action)].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  return <>
    {!preview && <div className={css.heading}><h1>Audit log</h1></div>}
    <section className={css.panel}>
      <div className={css.panelHead}>
        <h2>{preview ? "Recent changes" : "Last 100 administrative changes"}</h2>
        {preview ? <Link href="/superadmin/audit" className={css.more}>View audit log <ArrowRight size={15}/></Link>
          : <SearchField label="Search audit log" value={query} onChange={setQuery} />}
      </div>
      <ReportState report={report} label="the audit log" />
      {events && (!events.length ? <p className="px-6 pb-6 text-sm text-muted-foreground">{query ? "No matches found." : "No changes recorded yet."}</p> :
        <div className="overflow-x-auto">
          <table className={css.table}>
            <thead><tr><th>Action</th><th className="hidden md:table-cell">Type</th>
              <th className="hidden sm:table-cell">Target</th><th className="hidden sm:table-cell">Actor</th>
              <th className="text-right">Time</th></tr></thead>
            <tbody>{events.map((event,index) => <EventRow key={index} event={event} preview={preview} />)}</tbody>
          </table>
        </div>)}
    </section>
  </>;
}
