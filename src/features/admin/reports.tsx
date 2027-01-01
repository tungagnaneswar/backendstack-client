"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Search, type LucideIcon } from "lucide-react";
import { apiClient } from "@/shared/api/client";
import { useAuth } from "@/shared/context/AuthContext";
import { accountRequest } from "@/shared/context/LearningContext";
import css from "./admin.module.css";

export type Metric = { Metric: string; Total: string | number };
export type Stats = {
  total_revenue_inr: number;
  this_month_revenue_inr: number;
  total_paid_orders: number;
  total_pending_orders: number;
  total_failed_orders: number;
};

export const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 });
export function number(value?: number | string) {
  return value == null ? "—" : Number(value).toLocaleString("en-IN");
}
export function metric(rows: Metric[] | undefined, label: string) {
  return rows?.find(row => row.Metric === label)?.Total;
}

// Tie each result to its account and query, including while changing filters.
export function useReport<T>(path: string | null) {
  const { user } = useAuth();
  const account = user?.id;
  const [version, setVersion] = useState(0);
  const key = JSON.stringify([account, path, version]);
  const [result, setResult] = useState<{ key: string; data?: T; failed?: boolean }>();
  useEffect(() => {
    if (!path || !account) return;
    let active = true;
    const request = path.startsWith("/payments/")
      ? apiClient.get<{data: T}>(path).then(response => response.data.data)
      : accountRequest<T>(account, path);
    request.then(data => {
      if (active) setResult({key, data});
    }).catch(() => { if (active) setResult({key, failed: true}); });
    return () => { active = false; };
  }, [account, path, key]);
  const current = result?.key === key ? result : undefined;
  return {
    data: current?.data, failed: current?.failed,
    loading: Boolean(path && !current),
    retry: () => setVersion(v => v + 1),
  };
}

export function ReportState({ report, label }: {
  report: {failed?: boolean; retry: () => void; loading: boolean}; label: string;
}) {
  if (report.failed) return <p role="alert" className="p-5 text-sm">
    Couldn’t load {label}. <button className={css.more} onClick={report.retry}>Try again</button>
  </p>;
  if (!report.loading) return null;
  return <div role="status" className="space-y-3 p-5 motion-safe:animate-pulse">
    <span className="sr-only">Loading {label}</span>
    <div className="h-4 w-2/3 rounded bg-muted" /><div className="h-4 w-1/2 rounded bg-muted" />
  </div>;
}

export type Stat = { label: string; value: ReactNode; icon: LucideIcon };
export function Metrics({ stats, title }: { stats: Stat[]; title: string }) {
  return <dl aria-label={title} className={css.panel + " " + css.metrics}>
    {stats.map(({label, value, icon: Icon}) => <div key={label}>
      <dt><Icon size={17} aria-hidden />{label}</dt>
      <dd>{value}</dd>
    </div>)}
  </dl>;
}

export function SearchField({ value, onChange, label }: { value: string; onChange: (text: string) => void; label: string }) {
  return <div className="relative w-full sm:max-w-xs">
    <Search size={16} className="absolute top-2.5 left-3 text-muted-foreground" />
    <input type="search" aria-label={label} placeholder={label}
      className="h-9 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-sm" value={value}
      onChange={event => onChange(event.target.value)} />
  </div>;
}
