import { createSavedIdsHook } from "@/shared/hooks/useSavedIds";

export const useSolved = createSavedIdsHook("solved", "backendstack.practice.solved");
export const colors = {
  Easy: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Medium: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  Hard: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
};
