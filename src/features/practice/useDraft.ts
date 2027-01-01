import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { accountRequest } from "@/shared/context/LearningContext";

type Draft = { code: string | null; version: number };
type Ready = { initial: string; save: (text: string) => void; guest: string | null };

// The editor mounts only after the initial read. Serialize writes so every
// update uses the version returned by its predecessor, even on a slow network.
export function useDraft(account: string | null, id: string, starter: string) {
  const [ready, setReady] = useState<Ready>();
  const [message, setMessage] = useState("Loading draft…");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const key = "backendstack.practice.draft." + id;
    const path = "/drafts/" + encodeURIComponent(id);
    let active = true;
    let version = 0;
    let saved: string | undefined;
    let pending: string | undefined;
    let saving = false;
    let conflict = false;
    let timer: ReturnType<typeof setTimeout>;
    const status = (value: string) => { if (active) setMessage(value); };

    async function flush() {
      clearTimeout(timer);
      if (!account || saving || conflict || pending === undefined) return;
      const code = pending;
      pending = undefined;
      if (code === saved) {
        status(version ? "Saved to your account" : "Drafts save to your account");
        return;
      }
      saving = true;
      try {
        const result = await accountRequest<Draft>(account, path, "PUT", { version, code });
        version = result.version;
        saved = code;
        saving = false;
        if (pending !== undefined) void flush();
        else status("Saved to your account");
      } catch (error) {
        saving = false;
        // A lost response may still have committed the write.
        saved = undefined;
        pending ??= code;
        conflict = isAxiosError(error) && error.response?.status === 409;
        status(conflict ? "Draft changed elsewhere. Copy your code before reloading."
          : "Draft not saved. Check your connection or size (64 KB). Copy it before leaving.");
      }
    }

    function save(text: string) {
      if (!account) {
        try {
          localStorage.setItem(key, text);
          status("Saved on this browser");
        } catch { status("Storage unavailable. Copy your draft before leaving."); }
        return;
      }
      if (conflict) return;
      pending = text;
      status("Saving…");
      clearTimeout(timer);
      timer = setTimeout(flush, 450);
    }

    async function load() {
      let guest: string | null = null;
      try { guest = localStorage.getItem(key); } catch { /* Browser storage is optional. */ }
      try {
        const draft = account ? await accountRequest<Draft>(account, path) : { code: guest, version: 0 };
        if (!active) return;
        version = draft.version;
        saved = draft.code ?? starter;
        setReady({ initial: saved, save, guest: account && !version ? guest : null });
        status(account ? (version ? "Saved to your account" : "Drafts save to your account") : "Drafts stay on this browser");
      } catch {
        status("Unable to load your draft.");
      }
    }

    function beforeUnload(event: BeforeUnloadEvent) {
      if (!saving && pending === undefined) return;
      void flush();
      event.preventDefault();
      event.returnValue = true;
    }
    function resume() { void flush(); }
    void load();
    window.addEventListener("beforeunload", beforeUnload);
    window.addEventListener("online", resume);
    window.addEventListener("blur", resume);
    return () => {
      active = false;
      window.removeEventListener("beforeunload", beforeUnload);
      window.removeEventListener("online", resume);
      window.removeEventListener("blur", resume);
      void flush();
    };
  }, [account, id, starter, retry]);

  return { ready, message, retry: () => setRetry(value => value + 1) };
}
