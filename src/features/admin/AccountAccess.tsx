"use client";

import { useEffect, useState } from "react";
import { accountRequest } from "@/shared/context/LearningContext";
import { AccountTable } from "@/shared/components/AccountTable";
import { useAuth, type Permission } from "@/shared/context/AuthContext";

import { collectionNames } from "./navigation";

type Account = {
  id: number;
  name: string | null;
  email: string;
  role: "admin" | "user" | "superadmin";
  permissions: Permission[];
  version: number;
  suspended: boolean;
};
type AccessPage = { accounts: Account[]; permissions: Permission[]; more: boolean };
const labels: Record<Permission, string> = {
  ...collectionNames,
  content: "All content collections",
  users: "View learner accounts",
  analytics: "View activity reports",
  support: "Handle gift cards, feedback and contact messages",
  billing: "View payments and revenue",
};

export function AccountAccess() {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === "superadmin") return <Manager key={user.id} actor={String(user.id)} />;
  return user.permissions?.includes("users")
    ? <AccountTable title="Latest 100 accounts" path="/admin/users" />
    : <p>Account access requires permission.</p>;
}

function Manager({ actor }: { actor: string }) {
  const [page, setPage] = useState<AccessPage>();
  const [cursors, setCursors] = useState<number[]>([]);
  const [revision, setRevision] = useState(0);
  const [failed, setFailed] = useState(false);
  const [notice, setNotice] = useState("");
  const before = cursors.at(-1);
  useEffect(() => {
    let active = true;
    accountRequest<AccessPage>(actor, "/admin/access" + (before ? "?before=" + before : ""))
      .then(data => { if (active) setPage(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [actor, before, revision]);

  function reload(message = "") {
    setPage(undefined);
    setFailed(false);
    setNotice(message);
    setRevision(version => version + 1);
  }

  return <>
    <section className="rounded-2xl border bg-card">
      <header className="border-b p-6">
        <h1 className="text-2xl font-bold">Account access</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage learners and admins. Saving a change signs the affected account out on every device.</p>
        {notice && <p role="status" className="mt-3 text-sm font-medium">{notice}</p>}
      </header>
      {failed ? <p role="alert" className="p-6">Could not load accounts. <button className="underline" onClick={() => reload()}>Retry</button></p>
        : !page ? <p className="p-6" role="status">Loading accounts…</p>
        : <>
          {page.accounts.map(account => <AccessRow key={account.id} actor={actor}
            account={account} options={page.permissions} reload={reload} />)}
          <footer className="flex items-center justify-between border-t px-6 py-4 text-sm">
            <button className="font-medium disabled:opacity-40" disabled={!before}
              onClick={() => { setCursors(cursors.slice(0,-1)); reload(); }}>Previous</button>
            <span>Page {cursors.length + 1}</span>
            <button className="font-medium disabled:opacity-40" disabled={!page.more}
              onClick={() => { setCursors([...cursors, page.accounts[page.accounts.length - 1].id]); reload(); }}>Next</button>
          </footer>
        </>}
    </section>
  </>;
}

function AccessRow({ actor, account, options, reload }: {
  actor: string; account: Account; options: Permission[]; reload: (message?: string) => void;
}) {
  const [draft, setDraft] = useState(account);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const changed = draft.role !== account.role || draft.suspended !== account.suspended ||
    options.some(key => draft.permissions.includes(key) !== account.permissions.includes(key));
  const identity = <span className="min-w-0 break-all font-medium">{account.email}</span>;
  if (account.role === "superadmin") return <div className="flex justify-between gap-3 border-b p-5 text-sm">{identity}<span>Superadmin · Protected</span></div>;

  async function save() {
    setSaving(true);
    setFailed(false);
    try {
      const { role, permissions, suspended, version } = draft;
      await accountRequest(actor, "/admin/access/" + account.id, "PUT", { role, permissions, suspended, version });
      reload("Access updated for " + account.email + ".");
    } catch {
      setFailed(true);
      setSaving(false);
    }
  }

  return <details className="border-b p-5 text-sm">
    <summary className="cursor-pointer">
      {identity}
      <span className="ml-3 inline-block rounded-full bg-muted px-3 py-1 capitalize">{account.role}</span>
      {account.suspended && <span className="ml-2 text-destructive">Suspended</span>}
    </summary>
    <fieldset className="mt-4 space-y-4 rounded-xl bg-muted/40 p-4" disabled={saving}>
      <legend className="sr-only">Access for {account.email}</legend>
      <label className="flex items-center gap-3">Role
        <select className="rounded-md border bg-background p-2" value={draft.role} onChange={event => {
          const role = event.target.value === "admin" ? "admin" : "user";
          setDraft({ ...draft, role, permissions: role === "user" ? [] : account.role === "admin" ? account.permissions : [] });
        }}>
          <option value="user">User</option><option value="admin">Admin</option>
        </select>
      </label>
      {draft.role === "admin" && <>
        <p className="font-semibold">Content library</p>
        <p className="text-muted-foreground">Editors can create, publish, move to Trash and restore items in selected collections.</p>
        {["content", "other"].map(section => <div key={section} className="grid gap-3 border-t pt-3 md:grid-cols-2">
          {options.filter(key => (section === "content") === (key === "content" || key in collectionNames)).map(key => {
            const inherited = key in collectionNames && draft.permissions.includes("content");
            return <label key={key} className={"flex items-center gap-2 " + (key === "content" ? "md:col-span-2 font-medium" : "")}>
              <input type="checkbox" checked={inherited || draft.permissions.includes(key)} disabled={inherited}
                onChange={event => {
                  const retained = draft.permissions.filter(p => p !== key && !(key === "content" && p in collectionNames));
                  setDraft({ ...draft, permissions: event.target.checked ? [...retained,key] : retained });
                }} />
              {labels[key]}
            </label>;
          })}
        </div>)}
      </>}
      <label className="flex items-center gap-2 border-t pt-4">
        <input type="checkbox" checked={draft.suspended} onChange={event => setDraft({ ...draft, suspended: event.target.checked })} />
        Suspend sign-in
      </label>
      {failed && <p role="alert">Unable to save. The account may have changed. <button onClick={() => reload()} className="underline">Reload accounts</button></p>}
      <div className="flex items-center gap-4">
        <button className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-40"
          disabled={!changed} onClick={save}>{saving ? "Saving…" : "Save access"}</button>
        <button onClick={() => { setDraft(account); setFailed(false); }}>Reset</button>
      </div>
    </fieldset>
  </details>;
}
