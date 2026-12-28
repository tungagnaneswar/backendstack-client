"use client";

import { useState } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { AlertCircle, ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { authService } from "@/shared/services/authService";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await authService.forgotPassword(email.trim());
      setSentMessage(res.message);
    } catch (error) {
      const err = isAxiosError<{ error?: string }>(error) ? error : undefined;
      setError(err?.response?.data?.error || "Unable to send reset request right now. Please try again shortly.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-[440px] rounded-2xl border border-border bg-card p-7 sm:p-8 shadow-sm space-y-6">
        <Link href="/" className="inline-flex">
          <Wordmark />
        </Link>

        {sentMessage ? (
          <div className="space-y-4">
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
              <MailCheck className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Check your email</h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{sentMessage}</p>
            </div>
            <Link
              href="/login"
              className={buttonVariants({ size: "lg", className: "w-full h-11 rounded-xl font-semibold" })}
            >
              Back to Sign In <ArrowRight className="ml-1.5 size-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Forgot password</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Enter your account email and we&apos;ll send a single-use 30-minute reset link.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl border border-rose-500/25 bg-rose-500/10 text-xs font-medium text-rose-600 dark:text-rose-400 flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground/80 uppercase tracking-wider">
                  Email Address
                </label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@institution.edu"
                  className="h-11 rounded-xl"
                />
              </div>

              <Button type="submit" disabled={busy} className="w-full h-11 rounded-xl font-semibold">
                {busy ? "Sending Reset Link..." : "Send Reset Link"}
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
            </form>

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" /> Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
