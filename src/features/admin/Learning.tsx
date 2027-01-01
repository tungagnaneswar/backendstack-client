"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { metric, number, ReportState, SearchField, useReport, type Metric } from "./reports";
import css from "./admin.module.css";
import styles from "./overview.module.css";

export function Learning({ compact = false, detail = false }: { compact?: boolean; detail?: boolean }) {
  const report = useReport<Metric[]>("/admin/learning");
  const total = (label: string) => metric(report.data, label);
  const visited = Number(total("Distinct learner and lesson pairs"));
  const completed = Number(total("Visited lessons marked complete"));
  const share = visited && Number.isFinite(completed) ? completed / visited * 100 : 0;
  const chart = <section className={css.panel + " " + styles.engagement}>
    <div className={css.panelHead}>
      <div><h2>Lesson completion</h2><p>Last 28 days</p></div>
      {!detail && <Link href="/analytics" className={css.more}>Analytics <ArrowRight size={15} /></Link>}
    </div>
    <ReportState report={report} label="lesson completion" />
    {report.data && <>
      <div className={styles.completion}>
        {visited > 0 && Number.isFinite(completed) ? <>
          <div className={styles.ring}>
            <svg viewBox="0 0 100 100" fill="none" strokeWidth="10" aria-hidden>
              <circle cx="50" cy="50" r="44" stroke="var(--open)" />
              <circle cx="50" cy="50" r="44" pathLength="100" stroke="var(--published)" strokeDasharray={share + " 100"} />
            </svg>
            <strong>{Math.round(share)}%</strong>
            <span>Completed</span>
          </div>
          <div className={styles.key}>
            <div><i />Completed <strong>{number(completed)}</strong></div>
            <div><i />Still open <strong>{number(visited - completed)}</strong></div>
          </div>
        </> : <p className="py-7 text-sm text-muted-foreground">{visited === 0 ? "No lesson visits in this period." : "Completion data unavailable."}</p>}
      </div>
      <dl className={styles.readerStats}>
        <div><dt>Signed-in readers</dt><dd>{number(total("Signed-in readers"))}</dd></div>
        <div><dt title="Readers active on at least two days">Returning readers</dt><dd>{number(total("Readers on multiple days"))}</dd></div>
      </dl>
    </>}
  </section>;
  return compact ? chart : <div className={styles.columns}>
    <MetricList title="Learning activity" rows={report.data} period="Last 28 days" />
    {chart}
  </div>;
}

function MetricList({ title, period, rows }: {title: string; period?: string; rows?: Metric[]}) {
  return <section className={css.panel}>
    <div className={css.panelHead}><h2>{title}</h2><span className="text-sm text-muted-foreground">{period}</span></div>
    <dl className="grid px-5 pb-3">
      {rows?.map(row => <div key={row.Metric} className="flex justify-between gap-4 border-t py-3 text-sm">
        <dt>{row.Metric}</dt><dd className="font-semibold tabular-nums">{number(row.Total)}</dd>
      </div>)}
    </dl>
    {rows && !rows.length && <p className="px-5 pb-5 text-sm text-muted-foreground">No activity recorded.</p>}
  </section>;
}

type Lesson = { Course: string; Lesson: string; Readers: number; Completed: number; "Still open": number };

export function Lessons() {
  const report = useReport<Lesson[]>("/admin/lessons");
  const [query, setQuery] = useState("");
  const matches = report.data?.filter(row => (row.Course + " " + row.Lesson).toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={css.panel}>
    <div className={css.panelHead}>
      <div><h2>Lessons by unfinished reads</h2><p>Last 28 days</p></div>
      <SearchField label="Search lessons or courses" value={query} onChange={setQuery} />
    </div>
    <ReportState report={report} label="lesson activity" />
    {matches && (!matches.length ? <p className="p-5 text-sm text-muted-foreground">
      {query ? "No matching lessons." : "No lesson visits in this period."}
    </p> : <div className="overflow-x-auto">
      <table className={css.table}>
        <thead><tr><th>Lesson / Course</th><th className="hidden text-right sm:table-cell">Readers</th><th className="hidden text-right sm:table-cell">Completed</th><th className="text-right">Still open</th></tr></thead>
        <tbody>{matches.map((row,i) => <tr key={i}>
          <td className="min-w-40 font-semibold [overflow-wrap:anywhere]">{row.Lesson}<p className="text-xs font-normal text-muted-foreground">{row.Course}</p>
            <p className="mt-1 text-xs font-normal text-muted-foreground sm:hidden">{number(row.Readers)} readers · {number(row.Completed)} completed</p>
          </td>
          <td className="hidden text-right sm:table-cell">{number(row.Readers)}</td><td className="hidden text-right sm:table-cell">{number(row.Completed)}</td>
          <td className="text-right font-semibold">{number(row["Still open"])}</td>
        </tr>)}</tbody>
      </table>
    </div>)}
  </section>;
}

export function Analytics() {
  const report = useReport<Metric[]>("/admin/analytics");
  return <>
    <div className={css.heading}><h1>Analytics</h1></div>
    <Learning detail />
    <p className="max-w-4xl text-sm leading-relaxed text-muted-foreground">
      Each signed-in reader counts once per lesson after five seconds of reading. Lessons stay open until marked complete.
      Returning readers visited on at least two days.
    </p>
    <Lessons />
    <ReportState report={report} label="platform totals" />
    {report.data && <MetricList title="Platform totals" rows={report.data} />}
  </>;
}
