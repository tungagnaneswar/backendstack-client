"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { authService } from "@/shared/services/authService";
import { Field, focusIssue, Submit, Notice, errorMessage, useHydrated, type Issues } from "./Fields";
import { actionToken, passwordIssue } from "./validation";
import { RequestLink } from "./RequestLink";
import styles from "./auth.module.css";

export function EmailAction({ mode }: { mode: "verify" | "reset" }) {
  const ready = useHydrated();
  return ready ? <EmailActionForm reset={mode === "reset"} /> : <p role="status">Opening your link...</p>;
}

function EmailActionForm({ reset }: { reset: boolean }) {
  const router = useRouter();
  const [token, setToken] = useState(() => actionToken(window.location));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [issues, setIssues] = useState<Issues>({});

  useEffect(() => {
    // Keep the link in component memory only.
    window.history.replaceState(window.history.state, "", window.location.pathname);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || busy) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    if (reset) {
      const next = {
        password: passwordIssue(password),
        confirm: password === data.get("confirm") ? undefined : "Passwords don’t match.",
      };
      setIssues(next);
      if (focusIssue(event.currentTarget, next)) return;
    }
    setError("");
    setBusy(true);
    try {
      if (reset) await authService.resetPassword(token, password);
      else await authService.verifyEmail(token);
      // Reset clears the authentication cookies. Reload to discard the previous account state.
      if (reset) window.location.replace("/login?reset=1");
      else router.replace("/login?verified=1");
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 400) setToken("");
      else setError(errorMessage(err));
      setBusy(false);
    }
  }

  if (!token) return (
    <>
      <Notice error>This link is missing, expired or already used.</Notice>
      <RequestLink mode={reset ? "reset" : "verify"} />
    </>
  );

  return (
    <>
      <h1>{reset ? <>Reset your <em>password</em></> : <>Verify your <em>email</em></>}</h1>
      <p>{reset ? "Choose a new password. This signs you out on all devices." :
        "Confirm you created a BackendStack account with this email address. If you didn’t, close this page."}</p>
      <form method="post" noValidate onSubmit={submit}>
        {reset && <>
          <Field name="password" error={issues.password} />
          <Field name="confirm" error={issues.confirm} />
        </>}
        <Notice error>{error}</Notice>
        <Submit busy={busy}>{reset ? "Update password" : "Verify email"}</Submit>
      </form>
      <p className={styles.switch}><Link href="/login">Back to sign in</Link></p>
    </>
  );
}
