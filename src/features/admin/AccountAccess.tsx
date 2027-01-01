"use client";

import { useState } from "react";
import { LockKeyhole, Pencil } from "lucide-react";
import { accountRequest } from "@/shared/context/LearningContext";
import { Button } from "@/shared/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/shared/ui/sheet";
import { Identity, UserDirectory } from "./UserDirectory";
import { ReportState, SearchField, useReport } from "./reports";
import css from "./admin.module.css";
import { useAuth, type Permission } from "@/shared/context/AuthContext";

import { collectionNames } from "./navigation";

type Account = {
  id: string;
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
  billing: "View payments and revenue",
};

export function AccountAccess() {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === "superadmin") return <Manager key={user.id} actor={String(user.id)} />;
  return user.permissions?.includes("users")
    ? <UserDirectory />
    : <p>Account access requires permission.</p>;
}

function Manager({ actor }: { actor: string }) {
  const [cursors, setCursors] = useState<string[]>([]);
  const [editing, setEditing] = useState<Account>();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [notice, setNotice] = useState("");
  const before = cursors.at(-1);
  const report = useReport<AccessPage>("/admin/access" + (before ? "?before=" + before : ""));
  const page = report.data;
  const matches = page?.accounts.filter(account => (!role || account.role === role) &&
    [account.name, account.email, account.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  function reload(message = "") {
    setEditing(undefined);
    setNotice(message);
    report.retry();
  }

  return <>
    <div className={css.heading}><h1>Users &amp; permissions</h1></div>
    {notice && <p role="status" className="rounded-lg bg-accent p-3 text-sm break-all text-accent-foreground">{notice}</p>}
    <section className={css.panel}>
      <div className={css.toolbar}>
        <SearchField value={query} onChange={setQuery} label="Search accounts on this page" />
        <select className={css.select} value={role} aria-label="Filter by role on this page" onChange={event => setRole(event.target.value)}>
          <option value="">All roles</option><option value="user">User</option>
          <option value="admin">Admin</option><option value="superadmin">Superadmin</option>
        </select>
      </div>
      <ReportState report={report} label="accounts" />
      {page && matches && <>
        {!matches.length ? <p className="p-5 text-sm text-muted-foreground">No matching accounts on this page.</p> :
          <table className={css.table}>
            <thead><tr><th>Account</th><th className="hidden sm:table-cell">Role</th><th className="hidden md:table-cell">Permissions</th>
              <th className="hidden sm:table-cell">Sign-in</th><th className="text-right">Access</th></tr></thead>
            <tbody>{matches.map(account => {
              const protectedAccount = account.role === "superadmin" || account.id === actor;
              return <tr key={account.id}>
                <td><Identity name={account.name} email={account.email} />
                  <p className="mt-1 text-xs capitalize sm:hidden">{account.role} · {account.suspended ? "Suspended" : "Active"}</p></td>
                <td className="hidden capitalize sm:table-cell">{account.role}</td>
                <td className="hidden text-muted-foreground md:table-cell">
                  {protectedAccount ? "Full access" : account.role === "user" ? "—" : account.permissions.length + " assigned"}
                </td>
                <td className="hidden sm:table-cell"><span className={account.suspended ? "text-red-700 dark:text-red-300" : "text-primary"}>
                  {account.suspended ? "Suspended" : "Active"}</span></td>
                <td className="text-right">{protectedAccount ?
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><LockKeyhole size={14} /> Protected</span> :
                  <Button variant="outline" className="bg-card" aria-label={"Edit access for " + account.email} onClick={() => setEditing(account)}>
                    <Pencil /> Edit
                  </Button>}
                </td>
              </tr>;
            })}</tbody>
          </table>}
        <footer className={css.pager}>
          <Button variant="outline" disabled={!before}
            onClick={() => { setCursors(cursors.slice(0,-1)); setNotice(""); }}>Previous</Button>
          <span>Page {cursors.length + 1}</span>
          <Button variant="outline" disabled={!page.more || !page.accounts.length}
            onClick={() => { setCursors([...cursors, page.accounts[page.accounts.length - 1].id]); setNotice(""); }}>Next</Button>
        </footer>
        {editing && <AccessEditor actor={actor} account={editing} options={page.permissions}
          reload={reload} close={() => setEditing(undefined)} />}
      </>}
    </section>
  </>;
}

function AccessEditor({ actor, account, options, reload, close }: {
  actor: string; account: Account; options: Permission[]; reload: (message?: string) => void; close: () => void;
}) {
  const [draft, setDraft] = useState(account);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const changed = draft.role !== account.role || draft.suspended !== account.suspended ||
    options.some(key => draft.permissions.includes(key) !== account.permissions.includes(key));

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

  return <Sheet open onOpenChange={open => { if (!open && !saving) close(); }}>
    <SheetContent showCloseButton={!saving} className={css.sheet + " gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg"}>
    <SheetHeader className="border-b p-5 pr-12">
      <SheetTitle className="text-xl font-bold">Edit access</SheetTitle>
      <SheetDescription className="break-all">{account.email}</SheetDescription>
    </SheetHeader>
    <fieldset className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 [&_input]:size-4" disabled={saving}>
      <legend className="sr-only">Access for {account.email}</legend>
      <label className="flex items-center gap-3">Role
        <select className={css.select} value={draft.role} onChange={event => {
          const role = event.target.value === "admin" ? "admin" : "user";
          setDraft({ ...draft, role, permissions: role === "user" ? [] : account.role === "admin" ? account.permissions : [] });
        }}>
          <option value="user">User</option><option value="admin">Admin</option>
        </select>
      </label>
      {draft.role === "admin" && <>
        <p className="font-semibold">Content library</p>
        <p className="text-muted-foreground">Editors can create, publish, move to Trash and restore items in selected collections.</p>
        {["content", "other"].map(section => <div key={section} className="grid gap-3 border-t pt-3 sm:grid-cols-2">
          {section === "other" && <p className="font-semibold sm:col-span-2">Accounts and reports</p>}
          {options.filter(key => (section === "content") === (key === "content" || key in collectionNames)).map(key => {
            const inherited = key in collectionNames && draft.permissions.includes("content");
            return <label key={key} className={"flex items-center gap-2 " + (key === "content" || section === "other" ? "sm:col-span-2 font-medium" : "")}>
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
    </fieldset>
    <footer className="space-y-4 border-t p-5">
      {failed && <p role="alert">Unable to save. The account may have changed. <button onClick={() => reload()} className="underline">Reload accounts</button></p>}
      <p className="text-muted-foreground">Saving changes signs this account out on every device.</p>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" className="mr-auto" disabled={saving || !changed}
          onClick={() => { setDraft(account); setFailed(false); }}>Reset</Button>
        <Button variant="outline" disabled={saving} onClick={close}>Cancel</Button>
        <Button disabled={saving || !changed} onClick={save}>{saving ? "Saving…" : "Save access"}</Button>
      </div>
    </footer>
    </SheetContent>
  </Sheet>;
}
