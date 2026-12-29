"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle, Moon, Sun } from "lucide-react";
import { isAxiosError } from "axios";
import { useTheme } from "@/shared/context/ThemeContext";
import { passwordHint } from "./validation";
import styles from "./auth.module.css";

export function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  return (
    <button type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export function errorMessage(error: unknown) {
  if (isAxiosError(error)) {
    if (!error.response) return "We couldn’t connect. Check your connection and try again.";
    if (error.response.status === 429) return "Too many attempts. Please try again in 15 minutes.";
    if (error.response.status === 401) return "The email or password didn’t match. Check both and try again.";
    if (error.response.status === 400) return error.response.data?.error || "Check your details and try again.";
  }
  return "Something went wrong. Please try again in a moment.";
}

export function Notice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  if (!children) return null;
  return <p className={styles.notice} role={error ? "alert" : "status"}>{children}</p>;
}

type FieldName = "name" | "email" | "password" | "confirm";
export type Issues = Partial<Record<FieldName, string>>;

export function Field({ name, current, error, defaultValue, forgotHref }: {
  name: FieldName;
  current?: boolean;
  error?: string;
  defaultValue?: string;
  forgotHref?: string;
}) {
  const [visible, setVisible] = useState(false);
  const password = name === "password" || name === "confirm";
  const label = { name: "Full name", email: "Email address", password: current ? "Password" : "New password", confirm: "Confirm password" }[name];
  const hint = name === "password" && !current;
  return (
    <div className={styles.field}>
      <div>
        <label htmlFor={name}>{label}</label>
        {forgotHref && <Link href={forgotHref}>Forgot password?</Link>}
      </div>
      <div>
        <input
          id={name} name={name} defaultValue={defaultValue} required
          type={password ? (visible ? "text" : "password") : name === "email" ? "email" : "text"}
          autoComplete={password ? (current ? "current-password" : "new-password") : name === "email" ? "email" : "name"}
          autoCapitalize={name === "name" ? "words" : "none"}
          spellCheck={false}
          maxLength={password ? undefined : 255}
          placeholder={name === "email" ? "you@example.com" : name === "name" ? "Your name" : undefined}
          aria-invalid={!!error}
          aria-describedby={error || hint ? name + "-hint" : undefined}
        />
        {password && (
          <button type="button" onClick={() => setVisible(!visible)}
            aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}>
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {(error || hint) && <p id={name + "-hint"} role={error ? "alert" : undefined}>{error || passwordHint}</p>}
    </div>
  );
}

const subscribe = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function Submit({ busy, children }: { busy: boolean; children: React.ReactNode }) {
  const ready = useHydrated();
  return (
    <button type="submit" className={styles.primary} disabled={!ready || busy} aria-busy={busy}>
      {children}
      {busy ? <LoaderCircle aria-hidden className="animate-spin" size={19} /> : <ArrowRight aria-hidden size={19} />}
    </button>
  );
}

export function focusIssue(form: HTMLFormElement, issues: Issues) {
  for (const field of ["name", "email", "password", "confirm"] as const) {
    if (!issues[field]) continue;
    form.querySelector<HTMLInputElement>("#" + field)?.focus();
    return true;
  }
  return false;
}
