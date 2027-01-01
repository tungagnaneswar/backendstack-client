"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BadgeCheck, BookOpenCheck, BookOpen, CircleHelp, CodeXml, FileText,
  FolderOpen, GraduationCap, IndianRupee, Library, MessagesSquare, RefreshCw, Send, UserCog, Users } from "lucide-react";
import { useAuth, type Collection, type User } from "@/shared/context/AuthContext";
import { Button } from "@/shared/ui/button";
import { adminNavigation, collectionNames, permittedCollections } from "./navigation";
import { currency, metric, Metrics, number, ReportState, useReport, type Metric, type Stats } from "./reports";
import { AuditLog } from "./AuditLog";
import { UserDirectory } from "./UserDirectory";
import { Billing } from "./Billing";
import { Learning, Lessons } from "./Learning";
import css from "./admin.module.css";
import styles from "./overview.module.css";

export function Overview() {
  const { user } = useAuth();
  const [revision, setRevision] = useState(0);
  if (!user) return null;
  const links = adminNavigation(user).slice(1);
  const owner = user.role === "superadmin";
  const primary = owner ? links[0] : links.find(link => link.href === "/content") ?? links[0];
  const Action = owner ? UserCog : primary?.icon ?? FolderOpen;

  return <>
    <div className={css.heading}>
      <h1>{owner ? "Platform overview" : "Admin overview"}</h1>
      {primary && <div className="flex items-center gap-2">
        <Button variant="outline" className="h-[39px] bg-card px-3" aria-label="Refresh overview" title="Refresh overview"
          onClick={() => setRevision(v => v + 1)}><RefreshCw key={revision} className={revision ? styles.refresh : ""} />
          <span className="hidden xl:inline">Refresh</span>
        </Button>
        <Link className={css.action} href={primary.href}>
          <Action size={17} />{owner ? "Manage access" : primary.href === "/content" ? "Open library" : "View " + primary.label.toLowerCase()}
        </Link>
      </div>}
    </div>
    {links.length ? <Workspace key={revision} user={user} /> :
      <section className={css.panel + " p-6"}>
        <h2 className="text-lg font-semibold">No permissions assigned</h2>
        <p className="mt-1 text-sm text-muted-foreground">Ask a superadmin to give you access to the collections or reports you need.</p>
      </section>}
  </>;
}

function Workspace({ user }: { user: User }) {
  const owner = user.role === "superadmin";
  const analytics = owner || user.permissions.includes("analytics");
  const billing = owner || user.permissions.includes("billing");
  const users = user.permissions.includes("users");
  const collections = permittedCollections(user);
  const hasContent = collections.length > 0;
  const activity = useReport<Metric[]>(analytics ? "/admin/analytics" : null);
  const revenue = useReport<Stats>(analytics && billing ? "/payments/admin/stats" : null);
  const total = (label: string) => number(metric(activity.data, label));
  return <>
    {analytics && <>
      <Metrics title="Platform totals" stats={[
        {label: "Total accounts", value: total("Accounts"), icon: Users},
        {label: "Active subscriptions", value: total("Active subscriptions"), icon: BadgeCheck},
        {label: "Lessons completed", value: total("Completed lessons"), icon: BookOpenCheck},
        billing ? {label: "Revenue this month", value: revenue.data ? currency.format(revenue.data.this_month_revenue_inr) : "—", icon: IndianRupee}
          : {label: "Practice submissions", value: total("Practice submissions"), icon: Send},
      ]} />
      {activity.failed && <ReportState report={activity} label="platform totals" />}
      {revenue.failed && <ReportState report={revenue} label="monthly revenue" />}
    </>}
    {(hasContent || analytics) && <div className={collections.length >= 5 && analytics ? styles.columns : "space-y-5"}>
      {hasContent && <Publishing collections={collections} owner={owner} />}
      {analytics && <Learning compact={collections.length >= 5} />}
    </div>}
    {owner ? <AuditLog preview /> : <>
      {users && <UserDirectory preview />}
      {billing && !analytics && <Billing preview />}
      {analytics && !hasContent && <Lessons />}
    </>}
  </>;
}

type Summary = { Collection: string; Total: string | number; Published: string | number };
const icons = { resources: Library, courses: GraduationCap, lessons: BookOpen, problems: CodeXml,
  articles: FileText, interviews: MessagesSquare, quizzes: CircleHelp };

function Publishing({ collections, owner }: { collections: Collection[]; owner: boolean }) {
  const report = useReport<Summary[]>("/admin/content");
  const rows = collections.flatMap(key => {
    const item = report.data?.find(row => row.Collection.toLowerCase() === key);
    return item ? [{key, total: Number(item.Total), published: Number(item.Published)}] : [];
  }).sort((a, b) => b.total - a.total);
  const max = rows[0]?.total || 1;
  const draftCount = rows.reduce((sum, row) => sum + row.total - row.published, 0);
  return <section className={css.panel}>
    <div className={css.panelHead}>
      <h2>Content library</h2>
      {owner ? <Link href="/content" className={css.more}>View library <ArrowRight size={15} /></Link>
        : report.data && <span className="text-sm text-muted-foreground">{number(draftCount)} {draftCount === 1 ? "draft" : "drafts"}</span>}
    </div>
    <ReportState report={report} label="content totals" />
    {report.data && (!rows.length ? <p className="px-6 pb-6 text-sm text-muted-foreground">No collections to show.</p> :
      <div className={styles.publishing}>
        <div className={styles.collectionHead}>
          <span>Collection</span>
          <span><i />Published</span>
          <span><i />Drafts</span>
        </div>
        {rows.map(({key, total, published}) => {
          const Icon = icons[key];
          const drafts = total - published;
          const url = "/content?collection=" + key;
          return <div key={key} className={styles.collection}>
            <Link className={styles.collectionName} href={url}>
              <Icon size={16} />{collectionNames[key]}
            </Link>
            <div aria-hidden className={styles.track}>
              <span style={{width: published / max * 100 + "%"}} />
              <span style={{width: drafts / max * 100 + "%"}} />
            </div>
            <Link href={url + "&status=Published"} aria-label={number(published) + " published " + key}>{number(published)}</Link>
            <Link href={url + "&status=Drafts"} aria-label={number(drafts) + " draft " + key}>{number(drafts)}</Link>
            <Link className={css.more + " " + styles.review} href={drafts ? url + "&status=Drafts" : url}>
              {drafts ? "Review drafts" : "View items"} <ArrowRight size={14} />
            </Link>
          </div>;
        })}
      </div>)}
  </section>;
}
