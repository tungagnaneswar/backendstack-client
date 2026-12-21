"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pencil, Plus, Search, Trash2, Undo2 } from "lucide-react";
import { useAuth, type Collection } from "@/shared/context/AuthContext";
import { accountRequest } from "@/shared/context/LearningContext";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { collectionNames, permittedCollections } from "./navigation";
import { ContentEditor, type Library, type Item } from "./ContentEditor";

const pageSize = 10;
const publicPaths: Record<Collection,string> = {
  resources: "/resources", courses: "/courses", lessons: "/courses", articles: "/articles", jobs: "/jobs",
  interviews: "/interview-prep", quizzes: "/quizzes", problems: "/practice",
};
const filters = ["All", "Published", "Drafts", "Trash"] as const;
type Filter = typeof filters[number];

export function ContentLibrary() {
  const { user } = useAuth();
  const [selected, setSelected] = useState<Collection>();
  if (!user) return null;
  const allowed = permittedCollections(user);
  if (!allowed.length) return <p>Content access required.</p>;
  const current = selected && allowed.includes(selected) ? selected : allowed[0];

  return <>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold tracking-tight">Content library</h1>
      <Link href={publicPaths[current]} target="_blank" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">
        View on site <ArrowUpRight size={15} />
      </Link>
    </div>
    <nav aria-label="Content collections" className="flex flex-wrap gap-1 border-b pb-3">
      {allowed.map(key => <button key={key} aria-pressed={current === key} onClick={() => setSelected(key)}
        className={"rounded-lg px-3 py-2 text-sm font-medium " + (key === current
          ? "bg-teal-600/10 text-teal-800 dark:text-teal-300" : "text-muted-foreground hover:bg-muted")}>
        {collectionNames[key]}
      </button>)}
    </nav>
    <CollectionView key={user.id + current} account={String(user.id)} name={current} />
  </>;
}

function CollectionView({ account, name }: { account: string; name: Collection }) {
  const [library, setLibrary] = useState<Library>();
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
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

  return <section className="overflow-hidden rounded-2xl border bg-card" aria-labelledby="collection-heading">
    <header className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
      <h2 id="collection-heading" className="text-xl font-semibold">{collectionNames[name]}</h2>
      <Button size="lg" disabled={!library} onClick={() => setEditing("new")}><Plus /> Add {singular}</Button>
    </header>
    {notice && <p role="status" className="mx-5 mb-4 break-words rounded-lg bg-teal-500/10 p-3 text-sm sm:mx-6">{notice}</p>}
    {failed ? <p role="alert" className="px-6 pb-6">Couldn’t load content. <button className="underline" onClick={() => refresh()}>Retry</button></p>
      : !library ? <p role="status" className="px-6 pb-6 text-sm text-muted-foreground">Loading…</p>
      : <>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6">
          <div className="flex flex-wrap gap-1">
            {filters.map(label => <Button key={label} variant={filter === label ? "secondary" : "ghost"} size="sm"
              aria-pressed={filter === label} onClick={() => { setPage(0); setFilter(label); setNotice(""); }}>
              {label === "Trash" && <Trash2 />}{label} {counts[label]}
            </Button>)}
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search size={16} className="absolute top-2.5 left-3 text-muted-foreground" />
            <Input type="search" aria-label={"Search " + name} placeholder={"Search " + name}
              className="h-9 pl-9" value={search} onChange={e => { setSearch(e.target.value); setPage(0); }} />
          </div>
        </div>
        {!matches.length && <p className="border-t p-6 text-sm">{query ? "No matches found." : trash ? "Trash is empty." : "No items here yet."}</p>}
        <ul>
          {matches.slice(start, start + pageSize).map(item =>
            <li key={item.id} className="flex items-center gap-3 border-t px-4 py-3 text-sm sm:gap-5 sm:px-6">
              <div className="min-w-0 flex-1">
                <span className="block truncate font-semibold" title={item.title}>{item.title}</span>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
              {trash ? <span className="text-xs text-muted-foreground">{new Date(item.deletedAt!).toLocaleDateString()}</span>
                : <span className={"rounded-full px-2 py-1 text-xs font-medium " + (item.published
                  ? "bg-teal-500/10 text-teal-800 dark:text-teal-300" : "bg-muted text-muted-foreground")}>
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
