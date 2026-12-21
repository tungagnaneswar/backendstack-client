"use client";

import { useAuth, type Permission } from "@/shared/context/AuthContext";
import { useEffect, useState } from "react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";

type Row = Record<string, string | number | null>;
type Props = { path: string; title: string; empty?: string };

export function AccountTable(props: Props) {
  const { store } = useLearning();
  const { user } = useAuth();
  const reports: Record<string, Permission> = {
    "/admin/learning": "analytics", "/admin/lessons": "analytics",
    "/admin/contact": "support", "/admin/analytics": "analytics", "/admin/content": "content", "/admin/users": "users",
  };
  if (props.path.startsWith("/admin/") && user?.role !== "superadmin" &&
    !user?.permissions?.includes(reports[props.path])) return null;
  return store.account ? <Table key={store.account + props.path} account={store.account} {...props} /> : null;
}

function Table({ account, path, title, empty }: Props & { account: string }) {
  const [rows, setRows] = useState<Row[]>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    accountRequest<Row[]>(account, path)
      .then(result => { if (active) setRows(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [account, path, retry]);

  const columns = rows?.length ? Object.keys(rows[0]) : [];
  return (
    <section className="overflow-hidden rounded-2xl border bg-card">
      <h2 className="border-b px-6 py-5 text-xl font-bold">{title}</h2>
      {failed ? <p role="alert" className="p-6">Unable to load this report. <button className="underline"
        onClick={() => { setFailed(false); setRetry(value => value + 1); }}>Retry</button></p>
        : !rows?.length ? <p className="p-6 text-muted-foreground" role="status">
          {rows ? empty ?? "No records yet." : "Loading…"}
        </p> : (
          <div className="overflow-x-auto">
            <table aria-label={title} className="w-full text-left text-sm">
              <thead className="bg-muted/50"><tr>{columns.map(key =>
                <th className="whitespace-nowrap px-6 py-3" key={key}>{key}</th>)}</tr></thead>
              <tbody>{rows.map((row, index) => (
                <tr className="border-t align-top" key={index}>
                  {columns.map(key => <td className="min-w-24 max-w-lg break-words px-6 py-4" key={key}>{row[key] ?? "—"}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
    </section>
  );
}
