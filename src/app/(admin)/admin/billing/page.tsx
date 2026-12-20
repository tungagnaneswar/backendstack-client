"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/shared/api/client";

type Stats = { total_revenue_inr: number; this_month_revenue_inr: number; total_paid_orders: number; total_pending_orders: number };
type Payment = { id: string; user_email: string; plan_name: string; amount_inr: number; status: string; created_at: string };
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function Billing() {
  const [report, setReport] = useState<{ stats: Stats; payments: Payment[] }>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiClient.get<{ data: Stats }>("/payments/admin/stats"),
      apiClient.get<{ data: Payment[] }>("/payments/admin/all"),
    ]).then(([stats, payments]) => {
      if (active) setReport({ stats: stats.data.data, payments: payments.data.data });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [retry]);

  if (failed) return <p role="alert">Couldn’t load payments. <button className="underline" onClick={() => {
    setFailed(false); setRetry(retry + 1);
  }}>Try again</button></p>;
  if (!report) return <p role="status">Loading payments…</p>;
  const { stats, payments } = report;
  return <>
    <h1 className="text-2xl font-bold">Billing</h1>
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Object.entries({
        "Total revenue": currency.format(stats.total_revenue_inr),
        "This month": currency.format(stats.this_month_revenue_inr),
        "Paid orders": stats.total_paid_orders,
        "Pending orders": stats.total_pending_orders,
      }).map(([label,value]) => <div key={label} className="rounded-2xl border bg-card p-5">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="mt-2 text-2xl font-semibold tabular-nums">{value}</dd>
      </div>)}
    </dl>
    <section className="overflow-hidden rounded-2xl border bg-card">
      <h2 className="border-b p-5 text-lg font-semibold">Latest payments</h2>
      {!payments.length ? <p className="p-5 text-muted-foreground">No payments yet.</p> :
        <div className="overflow-x-auto"><table className="w-full text-left text-sm">
          <thead className="bg-muted/50"><tr>{["Account","Plan","Amount","Status","Date"].map(label =>
            <th key={label} className="px-5 py-3">{label}</th>)}</tr></thead>
          <tbody>{payments.map(row => <tr key={row.id} className="border-t">
            {[row.user_email,row.plan_name,currency.format(row.amount_inr),row.status,new Date(row.created_at).toLocaleDateString()]
              .map((value,i) => <td className="whitespace-nowrap px-5 py-4" key={i}>{value ?? "—"}</td>)}
          </tr>)}</tbody>
        </table></div>}
    </section>
  </>;
}
