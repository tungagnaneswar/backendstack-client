"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { isAxiosError } from "axios";
import { AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { authService } from "@/shared/services/authService";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token || busy) return;
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const res = await authService.resetPassword(token, password);
      setDoneMessage(res.message);
    } catch (error) {
      const err = isAxiosError<{ error?: string }>(error) ? error : undefined;
      setError(err?.response?.data?.error || "Reset link is invalid or has expired.");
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

        {!token ? (
          <div className="space-y-4">
            <div className="grid size-11 place-items-center rounded-2xl bg-rose-500/10 text-rose-500">
              <AlertCircle className="size-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Missing reset link token</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Please request a new password reset link.
              </p>
            </div>
            <Link
              href="/forgot-password"
              className={buttonVariants({ className: "w-full h-11 rounded-xl font-semibold" })}
            >
              Request Reset Link <ArrowRight className="ml-1.5 size-4" />
            </Link>
          </div>
        ) : doneMessage ? (
          <div className="space-y-4">
            <div className="grid size-11 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Password updated</h1>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{doneMessage}</p>
            </div>
            <Link
              href="/login?reset=1"
              className={buttonVariants({ size: "lg", className: "w-full h-11 rounded-xl font-semibold" })}
            >
              Sign In <ArrowRight className="ml-1.5 size-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Set a new password</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Choose a strong password (at least 8 characters). Resetting signs out other active sessions.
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
                  New Password
                </label>
                <div className="relative">
                  <Input
                    type={showPass ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 rounded-xl pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showPass ? "Hide password" : "Show password"}
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground/80 uppercase tracking-wider">
                  Confirm Password
                </label>
                <Input
                  type={showPass ? "text" : "password"}
                  required
                  minLength={8}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 rounded-xl"
                />
              </div>

              <Button type="submit" disabled={busy} className="w-full h-11 rounded-xl font-semibold">
                {busy ? "Updating Password..." : "Update Password"}
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground text-sm">Loading reset form...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
