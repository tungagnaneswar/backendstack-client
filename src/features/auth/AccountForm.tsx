"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { isAxiosError } from "axios";
import { useAuth } from "@/shared/context/AuthContext";
import { loginDestination } from "@/shared/lib/redirect";
import { Field, focusIssue, Notice, Submit, errorMessage, type Issues } from "./Fields";
import { RequestLink } from "./RequestLink";
import { emailIssue, passwordIssue } from "./validation";
import styles from "./auth.module.css";

export function AccountForm({ mode }: { mode: "login" | "register" }) {
  const signup = mode === "register";
  const router = useRouter();
  const query = useSearchParams();
  const redirect = query.get("redirect");
  const suffix = redirect ? "?redirect=" + encodeURIComponent(redirect) : "";
  const { user, login, registerUser, isLoading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [issues, setIssues] = useState<Issues>({});
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) router.replace(loginDestination(redirect, user.role, user.onboardingCompleted));
  }, [user, router, redirect]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || isLoading || user) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const address = String(data.get("email") ?? "").trim();
    const name = String(data.get("name") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const next: Issues = {
      name: signup && Array.from(name).length < 2 ? "Enter at least two characters." : undefined,
      email: emailIssue(address),
      password: signup ? passwordIssue(password) : !password ? "Enter your password." : undefined,
    };
    setError("");
    setIssues(next);
    if (focusIssue(form, next)) return;
    setBusy(true);
    setEmail(address);
    try {
      if (signup) {
        const result = await registerUser({ name, email: address, password });
        if (result.verificationRequired) setPending(result.email);
      } else {
        await login({ email: address, password });
      }
    } catch (err) {
      if (!signup && isAxiosError(err) && err.response?.data?.code === "EMAIL_NOT_VERIFIED") {
        setPending(address);
      } else {
        setError(errorMessage(err));
      }
    } finally {
      setBusy(false);
    }
  }

  if (pending) {
    return <RequestLink mode="verify" address={pending} loginHref={"/login" + suffix}
      onEdit={() => setPending("")} />;
  }

  return (
    <>
      <h1>{signup ? <>Create your <em>account</em></> : <>Welcome <em>back</em></>}</h1>
      <p>{signup ? "Save your progress across lessons and coding exercises." : "Sign in to pick up where you left off."}</p>
      {!signup && !error && query.get("reset") === "1" && <Notice>Password updated. Sign in with your new password.</Notice>}
      {!signup && !error && query.get("verified") === "1" && <Notice>Email verified. You can now sign in.</Notice>}
      <form method="post" onSubmit={submit} noValidate onInput={(e) => {
        const key = (e.target as HTMLInputElement).name;
        setIssues(prev => ({ ...prev, [key]: undefined }));
        setError("");
      }}>
        {signup && <Field name="name" error={issues.name} />}
        <Field name="email" error={issues.email} defaultValue={email} />
        <Field name="password" current={!signup} error={issues.password} forgotHref={signup ? undefined : "/forgot-password"} />
        <Notice error>{error}</Notice>
        <Submit busy={busy || isLoading || !!user}>
          {signup ? (busy ? "Creating account…" : "Create account") : (busy ? "Signing in…" : "Sign in")}
        </Submit>
      </form>
      <p className={styles.switch}>
        {signup ? "Already have an account? " : "New to BackendStack? "}
        <Link href={(signup ? "/login" : "/register") + suffix}>{signup ? "Sign in" : "Create an account"}</Link>
      </p>
    </>
  );
}
