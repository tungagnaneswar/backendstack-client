"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, IndianRupee } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { currency, Metrics, number, ReportState, useReport, type Stats } from "./reports";
import css from "./admin.module.css";

type Payment = {
  id: string; user_email: string; plan_name: string; amount_inr: number; status: string; created_at: string;
  razorpay_order_id?: string; razorpay_payment_id?: string; failure_reason?: string;
};
const statusLabels: Record<string,string> = {created:"Pending", paid:"Paid", failed:"Failed", refunded:"Refunded"};

export function Billing({ preview = false }: {preview?: boolean}) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const limit = preview ? 5 : 25;
  const stats = useReport<Stats>("/payments/admin/stats");
  const payments = useReport<Payment[]>("/payments/admin/all?limit=" + limit + "&offset=" + page * limit + (status ? "&status=" + status : ""));
  return <>
    {!preview && <div className={css.heading}><h1>Billing</h1></div>}
    <ReportState report={stats} label="revenue" />
    {stats.data && <Metrics title="Billing totals" stats={[
      {label: "Total revenue", value: currency.format(stats.data.total_revenue_inr), icon: IndianRupee},
      {label: "Revenue this month", value: currency.format(stats.data.this_month_revenue_inr), icon: CalendarDays},
      {label: "Paid orders", value: number(stats.data.total_paid_orders), icon: CheckCircle2},
      {label: "Pending orders", value: number(stats.data.total_pending_orders), icon: Clock3},
    ]} />}
    <section className={css.panel}>
      <div className={css.panelHead}>
        <h2>{preview ? "Latest payments" : "Payments"}</h2>
        {preview ? <Link className={css.more} href="/admin/billing">View billing <ArrowRight size={15} /></Link>
          : <select className={css.select} value={status} aria-label="Payment status" onChange={event => { setStatus(event.target.value); setPage(0); }}>
            <option value="">All statuses</option>
            {Object.entries(statusLabels).map(([value,label]) => <option key={value} value={value}>{label}</option>)}
          </select>}
      </div>
      <ReportState report={payments} label="payments" />
      {payments.data && (!payments.data.length ? <p className="px-6 pb-6 text-sm text-muted-foreground">{page ? "No more payments." : status ? "No payments with this status." : "No payments yet."}</p> :
        <div className="overflow-x-auto">
          <table className={css.table}>
            <thead><tr><th>Account</th><th className="hidden sm:table-cell">Plan</th><th className="text-right">Amount</th><th className="hidden sm:table-cell">Status</th><th className="hidden text-right sm:table-cell">Date</th></tr></thead>
            <tbody>{payments.data.map(row => {
              const date = new Date(row.created_at).toLocaleDateString("en-GB", {day:"numeric", month:"short", year:"numeric"});
              const statusText = <span className={row.status === "paid" ? "font-medium text-primary" : row.status === "failed" ? "text-red-700 dark:text-red-300" : ""}>
                {statusLabels[row.status] ?? row.status}</span>;
              return <tr key={row.id}>
                <td className="font-medium [overflow-wrap:anywhere]">{row.user_email}
                  <p className="text-xs text-muted-foreground sm:hidden">{row.plan_name} · {date}</p>
                  {!preview && <details className="mt-1 max-w-sm text-xs font-normal text-muted-foreground">
                    <summary className="py-1 font-medium text-primary">Payment details</summary>
                    <dl className="space-y-2 py-1">
                      <div><dt className="font-semibold">Reference</dt><dd className="select-all">{row.id}</dd></div>
                      {row.razorpay_order_id && <div><dt className="font-semibold">Razorpay order</dt><dd className="select-all">{row.razorpay_order_id}</dd></div>}
                      {row.razorpay_payment_id && <div><dt className="font-semibold">Razorpay payment</dt><dd className="select-all">{row.razorpay_payment_id}</dd></div>}
                      {row.failure_reason && <div><dt className="font-semibold">Failure reason</dt><dd>{row.failure_reason}</dd></div>}
                    </dl>
                  </details>}
                </td>
                <td className="hidden sm:table-cell">{row.plan_name}</td>
                <td className="text-right font-semibold">{currency.format(row.amount_inr)}
                  <p className="text-xs font-normal sm:hidden">{statusText}</p>
                </td>
                <td className="hidden sm:table-cell">{statusText}</td>
                <td className="hidden text-right text-muted-foreground sm:table-cell">{date}</td>
              </tr>;
            })}</tbody>
          </table>
        </div>)}
      {!preview && (page > 0 || payments.data?.length === limit) && <footer className={css.pager}>
        <Button variant="outline" disabled={!page} onClick={() => setPage(page - 1)}>Previous</Button>
        Page {page + 1}
        <Button variant="outline" disabled={payments.data?.length !== limit} onClick={() => setPage(page + 1)}>Next</Button>
      </footer>}
    </section>
  </>;
}
