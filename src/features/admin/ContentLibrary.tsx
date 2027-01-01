"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pencil, Plus, Trash2, Undo2 } from "lucide-react";
import { useAuth, type Collection } from "@/shared/context/AuthContext";
import { accountRequest } from "@/shared/context/LearningContext";
import { Button } from "@/shared/ui/button";
import { SearchField } from "./reports";
import css from "./admin.module.css";
import { collectionNames, permittedCollections } from "./navigation";
import { ContentEditor, type Library, type Item } from "./ContentEditor";

const pageSize = 10;
const publicPaths: Record<Collection,string> = {
  resources: "/resources", courses: "/courses", lessons: "/courses", articles: "/articles",
  interviews: "/interview-prep", quizzes: "/quizzes", problems: "/practice",
};
const filters = ["All", "Published", "Drafts", "Trash"] as const;
type Filter = typeof filters[number];

export function ContentLibrary() {
  const { user } = useAuth();
  const params = useSearchParams();
  if (!user) return null;
  const allowed = permittedCollections(user);
  if (!allowed.length) return <p>Content access required.</p>;
  const current = allowed.find(key => key === params.get("collection")) ?? allowed[0];
  const filter = filters.find(label => label === params.get("status")) ?? "All";

  return <>
    <div className={css.heading}>
      <h1>Content library</h1>
      <Link href={publicPaths[current]} target="_blank" className={css.more}>
        View on site <ArrowUpRight size={15} />
      </Link>
    </div>
    <nav aria-label="Content collections" className="flex flex-wrap gap-x-4 gap-y-1 border-b sm:gap-x-6">
      {allowed.map(key => <Link key={key} aria-current={current === key ? "page" : undefined} href={"/content?collection=" + key}
        className={"border-b-2 py-2 text-sm font-semibold " + (key === current
          ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
        {collectionNames[key]}
      </Link>)}
    </nav>
    <CollectionView key={user.id + current} account={String(user.id)} name={current} filter={filter} />
  </>;
}

function CollectionView({ account, name, filter }: { account: string; name: Collection; filter: Filter }) {
  const [library, setLibrary] = useState<Library>();
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const [search, setSearch] = useState("");
  function setFilter(next: Filter) {
    window.history.replaceState(null, "", "/content?collection=" + name + "&status=" + next);
  }
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState("");
  const endpoint = "/admin/content/" + name;
  const singular = name === "quizzes" ? "quiz" : name === "interviews" ? "interview question" : name.slice(0,-1);

  useEffect(() => {
    let active = true;
    accountRequest<Library>(account, endpoint)
      .then(result => { if (active) setLibrary(result); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [account, endpoint, revision]);

  function refresh(message = "", nextFilter: Filter = filter) {
    setEditing(null);
    setNotice(message);
    setFailed(false);
    setLibrary(undefined);
    setFilter(nextFilter);
    if (message) { setSearch(""); setPage(0); }
    setRevision(value => value + 1);
  }

  const query = search.trim().toLowerCase();
  const items = library?.items ?? [];
  const active = items.filter(item => !item.deletedAt);
  const counts = { All: active.length, Trash: items.length - active.length,
    Published: active.filter(i => i.published).length, Drafts: active.filter(i => !i.published).length };
  const matches = items.filter(item => {
    if (filter === "Trash" ? !item.deletedAt : item.deletedAt) return false;
    if (filter === "Drafts" && item.published || filter === "Published" && !item.published) return false;
    return [item.title, item.subtitle, item.url, ...(item.tags ?? [])].some(text => text?.toLowerCase().includes(query));
  });
  const lastPage = Math.max(0, Math.ceil(matches.length / pageSize) - 1);
  const current = Math.min(page, lastPage);
  const start = current * pageSize;
  const trash = filter === "Trash";

  return <section className={css.panel} aria-labelledby="collection-heading">
    <header className={css.panelHead}>
      <h2 id="collection-heading">{collectionNames[name]}</h2>
      <Button size="lg" disabled={!library} onClick={() => setEditing("new")}><Plus /> Add {singular}</Button>
    </header>
    {notice && <p role="status" className="mx-5 mb-4 break-words rounded-lg bg-teal-500/10 p-3 text-sm sm:mx-6">{notice}</p>}
    {failed ? <p role="alert" className="px-6 pb-6">Couldn’t load content. <button className="underline" onClick={() => refresh()}>Retry</button></p>
      : !library ? <p role="status" className="px-6 pb-6 text-sm text-muted-foreground">Loading…</p>
      : <>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex flex-wrap gap-1">
            {filters.map(label => <Button key={label} variant="ghost" size="sm" className="h-9 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              aria-pressed={filter === label} onClick={() => { setPage(0); setFilter(label); setNotice(""); }}>
              {label === "Trash" && <Trash2 />}{label} {counts[label]}
            </Button>)}
          </div>
          <SearchField label={"Search " + name} value={search} onChange={value => { setSearch(value); setPage(0); }} />
        </div>
        {!matches.length && <p className="border-t p-6 text-sm">{query ? "No matches found." : trash ? "Trash is empty." : "No items here yet."}</p>}
        <ul>
          {matches.slice(start, start + pageSize).map(item =>
            <li key={item.id} className="flex items-center gap-3 border-t px-4 py-3 text-sm hover:bg-muted/50 sm:gap-5 sm:px-6">
              <div className="min-w-0 flex-1">
                <span className="line-clamp-2 font-semibold [overflow-wrap:anywhere] sm:block sm:truncate" title={item.title}>{item.title}</span>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
              {trash ? <span className="text-xs text-muted-foreground">{new Date(item.deletedAt!).toLocaleDateString()}</span>
                : <span className={"flex items-center gap-1.5 text-xs font-medium before:size-2 before:rounded-full " + (item.published
                  ? "before:bg-[var(--published)]" : "before:bg-[var(--draft)]")}>
                  {item.published ? "Published" : "Draft"}
                </span>}
              <Button variant="outline" aria-label={(trash ? "Restore " : "Edit ") + item.title} onClick={() => setEditing(item)}>
                {trash ? <><Undo2 /> Restore</> : <><Pencil /><span className="hidden sm:inline">Edit</span></>}
              </Button>
            </li>)}
        </ul>
        {matches.length > 0 && <footer className="flex items-center justify-between gap-2 border-t px-4 py-4 text-sm sm:px-6">
          <span className="text-muted-foreground">{start + 1}–{Math.min(start + pageSize, matches.length)} of {matches.length}</span>
          <div className="flex gap-2">
            <Button variant="outline" disabled={!current} onClick={() => setPage(current - 1)}>Previous</Button>
            <Button variant="outline" disabled={current >= lastPage} onClick={() => setPage(current + 1)}>Next</Button>
          </div>
        </footer>}
        {editing && <ContentEditor account={account} library={library} endpoint={endpoint} singular={singular}
          item={editing === "new" ? undefined : editing} close={() => setEditing(null)} saved={refresh} />}
      </>}
  </section>;
}
