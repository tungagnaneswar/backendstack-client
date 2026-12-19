// New saves use BackendStack keys. Existing visitors keep their work on this origin.
export const browserKeys = {
  theme: "backendstack.theme",
  progress: "backendstack.progress",
  jobs: "backendstack.jobs.saved",
  pins: "backendstack.resources.pinned",
  solved: "backendstack.practice.solved",
} as const;

export const legacyKeys = {
  [browserKeys.theme]: "gnanadhan-theme",
  [browserKeys.progress]: "gnan_progress",
  [browserKeys.jobs]: "gnanadhan_saved_jobs",
  [browserKeys.pins]: "gnanadhan_pinned_resources",
} as const;

export type BrowserKey = typeof browserKeys[keyof typeof browserKeys];

export function readBrowserValue(key: BrowserKey, storage: Pick<Storage, "getItem"> = localStorage) {
  const current = storage.getItem(key);
  if (current !== null || key === browserKeys.solved) return current;
  return storage.getItem(legacyKeys[key]);
}
