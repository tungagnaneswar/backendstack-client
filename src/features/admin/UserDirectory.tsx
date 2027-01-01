"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ReportState, SearchField, useReport } from "./reports";
import css from "./admin.module.css";

type Person = { ID: string; Name: string | null; Email: string; Role: string; Joined: string | null };

export function Identity({name, email}: {name: string | null; email: string}) {
  const words = name?.trim().split(/\s+/);
  const initials = words?.[0] ? words[0][0] + (words.length > 1 ? words.at(-1)![0] : "") : email[0];
  return <div className="flex min-w-0 items-center gap-3">
    <span aria-hidden className="hidden size-9 shrink-0 place-content-center rounded-full bg-accent text-xs font-bold text-accent-foreground uppercase sm:grid">{initials}</span>
    <div className="min-w-0 [overflow-wrap:anywhere]">
      {name && <p className="font-semibold">{name}</p>}
      <p className={name ? "text-[13px] text-muted-foreground" : "font-medium"}>{email}</p>
    </div>
  </div>;
}

export function UserDirectory({ preview = false }: {preview?: boolean}) {
  const report = useReport<Person[]>("/admin/users");
  const [query, setQuery] = useState("");
  const rows = preview ? report.data?.slice(0,5) : report.data?.filter(row =>
    Object.values(row).join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    {!preview && <div className={css.heading}><h1>Users</h1></div>}
    <section className={css.panel}>
      <div className={css.panelHead}>
        <h2>{preview ? "User accounts" : "Account directory"}</h2>
        {preview ? <Link className={css.more} href="/users">View users <ArrowRight size={15} /></Link>
          : <SearchField label="Search up to 100 accounts" value={query} onChange={setQuery} />}
      </div>
      <ReportState report={report} label="accounts" />
      {rows && (!rows.length ? <p className="px-5 pb-5 text-sm text-muted-foreground">{query ? "No matching accounts." : "No accounts found."}</p> :
        <table className={css.table}>
          <thead><tr><th>Account</th><th className="hidden sm:table-cell">Role</th><th className="hidden text-right sm:table-cell">Joined</th></tr></thead>
          <tbody>{rows.map(row => <tr key={row.ID}>
            <td><Identity name={row.Name} email={row.Email} />
              <p className="mt-1 text-xs text-muted-foreground first-letter:uppercase sm:hidden">
                {row.Role}{row.Joined && " · Joined " + row.Joined}
              </p>
              {!preview && <details className="mt-1 text-xs text-muted-foreground sm:ml-12">
                <summary className="py-1 font-medium text-primary">Account ID</summary>
                <span className="select-all [overflow-wrap:anywhere]">{row.ID}</span>
              </details>}
            </td>
            <td className="hidden capitalize sm:table-cell">{row.Role}</td>
            <td className="hidden text-right text-muted-foreground sm:table-cell">{row.Joined ?? "—"}</td>
          </tr>)}</tbody>
        </table>)}
    </section>
  </>;
}
