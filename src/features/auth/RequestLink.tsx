"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { MailCheck } from "lucide-react";
import { authService } from "@/shared/services/authService";
import { Field, focusIssue, Submit, Notice, errorMessage } from "./Fields";
import { emailIssue } from "./validation";
import styles from "./auth.module.css";

export function RequestLink({ mode, address, onEdit, loginHref = "/login" }: {
  mode: "verify" | "reset";
  address?: string;
  onEdit?: () => void;
  loginHref?: string;
}) {
  const reset = mode === "reset";
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState("");
  const [invalid, setInvalid] = useState<string>();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const destination = address || sent;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const email = destination || String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const issue = emailIssue(email);
    setInvalid(issue);
    if (focusIssue(event.currentTarget, { email: issue })) return;
    setBusy(true);
    setNotice("");
    setError("");
    try {
      const response = reset ? await authService.forgotPassword(email) : await authService.resendVerification(email);
      if (destination) setNotice(response.message);
      setSent(email);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {destination ? (
        <div role="status">
          <MailCheck size={36} className="mb-4 text-primary" aria-hidden />
          <h1>Check your <em>inbox</em></h1>
          <p>{reset ? "If an account exists, look for a reset link at " : "Look for a verification link at "}
            <strong>{destination}</strong>. Check your spam folder too.</p>
          {!reset && <p>Already verified? You can sign in or <Link href="/forgot-password">reset your password</Link>.</p>}
        </div>
      ) : (
        <>
          <h1>{reset ? <>Forgot your <em>password?</em></> : <>Get a new <em>link</em></>}</h1>
          <p>{reset ? "Enter your account email to request a password reset link." : "Enter your account email to request another verification link."}</p>
        </>
      )}
      <form method="post" onSubmit={submit} noValidate>
        {!destination && <Field name="email" error={invalid} />}
        <Notice error>{error}</Notice>
        <Notice>{notice}</Notice>
        <Submit busy={busy}>{busy ? "Sending…" : (destination ? "Resend " : "Send ") + (reset ? "reset link" : "verification email")}</Submit>
      </form>
      <p className={styles.switch}>
        {destination && (
          <button type="button" disabled={busy} onClick={() => {
            setSent(""); setNotice(""); setError(""); onEdit?.();
          }}>Change email</button>
        )}
        <Link href={loginHref}>Back to sign in</Link>
      </p>
    </>
  );
}
