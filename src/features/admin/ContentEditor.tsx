import { useEffect, useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { Plus, Trash2 } from "lucide-react";
import { accountRequest } from "@/shared/context/LearningContext";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/shared/ui/sheet";
import { Textarea } from "@/shared/ui/textarea";
import css from "./admin.module.css";

type Choice = string | { value: string; label: string };
type Field = {
  key: string; label: string; type: string; optional?: boolean; initial?: string | number;
  choices?: Choice[]; fields?: Field[]; min?: number; max?: number; hint?: string;
};
type Values = Record<string, unknown>;
export type Item = {
  id: string; version: string; title: string; subtitle: string; published: boolean;
  deletedAt: string | null; tags?: string[]; url?: string;
};
export type Library = { items: Item[]; fields: Field[]; next?: number };
type Props = {
  account: string; endpoint: string; singular: string; library: Library; item?: Item;
  close: () => void;
  saved: (message: string, filter: "All" | "Drafts" | "Trash") => void;
};

function readForm(fields: Field[], data: FormData, prefix = ""): Values {
  const result: Values = {};
  for (const field of fields) {
    const name = prefix + field.key;
    const raw = String(data.get(name) ?? "");
    switch (field.type) {
      case "group":
        result[field.key] = Array.from({ length: Number(raw) }, (_, i) => readForm(field.fields!, data, name + "." + i + "."));
        break;
      case "tags":
      case "lines":
        result[field.key] = raw.split(field.type === "tags" ? "," : "\n").map(s => s.trim()).filter(Boolean);
        break;
      case "number":
      case "decimal":
        result[field.key] = raw ? Number(raw) : null;
        break;
      case "boolean":
        result[field.key] = data.has(name);
        break;
      default:
        result[field.key] = raw;
    }
  }
  return result;
}

function Group({ field, rows }: { field: Field; rows: Values[] }) {
  const min = Math.max(rows.length, field.min ?? 0);
  const [count, setCount] = useState(min);
  return <div className="space-y-3">
    <input type="hidden" name={field.key} value={count} />
    {Array.from({ length: count }, (_, index) => <fieldset key={index} className="min-w-0 space-y-3 rounded-xl border p-4">
      <legend className="px-1 font-semibold">{field.label} {index + 1}</legend>
      {field.fields?.map(child => <Control key={child.key} field={child} name={field.key + "." + index + "." + child.key}
        value={rows[index]?.[child.key]} />)}
    </fieldset>)}
    <div className="flex flex-wrap gap-2">
      {count < (field.max ?? 100) && <Button type="button" variant="outline" onClick={() => setCount(count + 1)}>
        <Plus /> Add {field.label.toLowerCase()}
      </Button>}
      {count > min && <Button type="button" variant="ghost" onClick={() => setCount(count - 1)}>Undo last addition</Button>}
    </div>
  </div>;
}

function Control({ field, value, name, readOnly }: { field: Field; value?: unknown; name: string; readOnly?: boolean }) {
  const { type, label, optional, choices } = field;
  if (type === "group") return <Group field={field} rows={Array.isArray(value) ? value : []} />;
  if (type === "boolean") return <label className="flex items-center gap-2">
    <input type="checkbox" name={name} defaultChecked={Boolean(value)} />{label}
  </label>;
  const initial = Array.isArray(value) ? value.join(type === "tags" ? ", " : "\n") : String(value ?? field.initial ?? "");
  const props = { name, required: !optional, defaultValue: initial };
  const hint = field.hint ?? (type === "tags" ? "Separate with commas." : type === "lines" ? "Enter one per line." : undefined);
  return <label className="grid min-w-0 gap-1.5 text-sm font-medium">
    {label}{optional ? " (optional)" : ""}
    {type === "select" ? <select {...props} className="h-9 w-full rounded-lg border border-input bg-background px-2 font-normal">
      <option value="" disabled={!optional}>{optional ? "None" : "Select " + label.toLowerCase()}</option>
      {choices?.map(option => typeof option === "string" ? <option key={option}>{option}</option>
        : <option key={option.value} value={option.value}>{option.label}</option>)}
    </select> : type === "textarea" || type === "lines" ?
      <Textarea {...props} className="max-h-64 font-normal" />
      : type === "number" || type === "decimal" ?
        <Input {...props} type="number" min={type === "number" ? 1 : 0} step={type === "number" ? 1 : name === "price" ? 0.01 : 0.1} />
        : <Input {...props} type={type === "url" || type === "date" ? type : "text"} readOnly={readOnly}
          maxLength={type === "text" ? 255 : 2048} className="font-normal read-only:bg-muted" />}
    {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
  </label>;
}

export function ContentEditor({ account, endpoint, singular, library, item, close, saved }: Props) {
  const restore = Boolean(item?.deletedAt);
  const [values, setValues] = useState<Values | undefined>(item && !restore ? undefined : { position: library.next });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [published, setPublished] = useState(item?.published ?? false);
  const [trash, setTrash] = useState(false);
  const path = endpoint + (item ? "/" + encodeURIComponent(item.id) : "");

  useEffect(() => {
    if (!item || restore) return;
    let active = true;
    accountRequest<Values>(account, path).then(data => {
      if (active) { setValues(data); setPublished(Boolean(data.published)); }
    }).catch(() => { if (active) setError("Unable to load this item. Close and refresh the library."); });
    return () => { active = false; };
  }, [account, item, path, restore]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !values) return;
    const version = values.version ?? item?.version;
    const payload = trash || restore ? { version }
      : { ...readForm(library.fields, new FormData(event.currentTarget)), published, version };
    setBusy(true);
    setError("");
    try {
      await accountRequest(account, restore ? path + "/restore" : path,
        trash ? "DELETE" : restore || !item ? "POST" : "PUT", payload);
      if (trash) saved("Moved to Trash. You can restore this item at any time.", "Trash");
      else if (restore) saved("Restored as a draft. Review it before publishing.", "Drafts");
      else saved(published ? "Published successfully." : "Saved as a draft.", published ? "All" : "Drafts");
    } catch (err) {
      setError((isAxiosError(err) && err.response?.data?.error) || "Couldn’t save your changes. Please try again.");
      setBusy(false);
    }
  }

  return <Sheet open onOpenChange={open => { if (!open && !busy) close(); }}>
    <SheetContent className={css.sheet + " gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl"} showCloseButton={!busy}>
      <SheetHeader className="border-b p-5 pr-12">
        <SheetTitle className="text-xl font-bold">{restore ? "Restore " : item ? "Edit " : "Add "}{singular}</SheetTitle>
        <SheetDescription>{restore ? "Restored items stay private until published." :
          "Save as a draft or publish for learners."}</SheetDescription>
      </SheetHeader>
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        {restore ? <p className="flex-1 break-words p-5">Restore “{item?.title}” as a draft?</p> :
          !values ? <p className="flex-1 p-5" role="status">{!error && "Loading…"}</p> :
            <fieldset disabled={busy || trash} className="min-h-0 min-w-0 flex-1 space-y-4 overflow-y-auto p-5 disabled:opacity-60">
              {library.fields.map(field => <Control key={field.key} field={field} name={field.key} value={values[field.key]}
                readOnly={Boolean(item && singular === "article" && field.key === "slug")} />)}
              <label className="flex items-center gap-3 rounded-xl border bg-muted/30 p-4 font-medium">
                <input type="checkbox" className="size-4 accent-teal-600" checked={published}
                  onChange={e => setPublished(e.target.checked)} /> Published
              </label>
            </fieldset>}
        <div className="space-y-3 border-t p-4">
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {trash && <p role="alert" className="break-words">Move “{item?.title}” to Trash? It will be unpublished. Unsaved edits will be discarded.</p>}
          <div className="flex flex-wrap items-center justify-end gap-2">
            {item && !restore && !trash && <Button type="button" variant="destructive" className="mr-auto"
              disabled={busy || !values} onClick={() => { setError(""); setTrash(true); }}>
              <Trash2 /> Move to Trash
            </Button>}
            <Button type="button" variant="outline" disabled={busy}
              onClick={() => { if (trash) { setTrash(false); setError(""); } else close(); }}>Cancel</Button>
            <Button type="submit" variant={trash ? "destructive" : "default"} disabled={busy || !values}>
              {busy ? "Saving…" : trash ? "Confirm move" : restore ? "Restore draft" : !published ? "Save draft" : item?.published ? "Save changes" : "Publish"}
            </Button>
          </div>
        </div>
      </form>
    </SheetContent>
  </Sheet>;
}
