"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { isAxiosError } from "axios";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { authService, type VerifyEmailResult } from "@/shared/services/authService";

// Deduplicate single-use token verification across React StrictMode double-mounts
const inFlightVerifications = new Map<string, Promise<VerifyEmailResult>>();

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const [status, setStatus] = useState<"verifying" | "verified" | "error">(() =>
    token ? "verifying" : "error"
  );
  const [message, setMessage] = useState<string>(() =>
    token ? "Verifying your email address..." : "Missing verification token. Request a fresh link below."
  );
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [resendEmail, setResendEmail] = useState("");
  const [resendBusy, setResendBusy] = useState(false);
  const [resendNotice, setResendNotice] = useState<string | null>(null);

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!token) return;

    let request = inFlightVerifications.get(token);
    if (!request) {
      request = authService.verifyEmail(token);
      inFlightVerifications.set(token, request);
    }

    request
      .then((res) => {
        if (!mountedRef.current) return;
        setVerifiedEmail(res.email);
        setMessage(res.message);
        setStatus("verified");
      })
      .catch((error) => {
        if (!mountedRef.current) return;
        const err = isAxiosError<{ error?: string }>(error) ? error : undefined;
        setMessage(err?.response?.data?.error || "Verification link is invalid or has expired.");
        setStatus("error");
      });
  }, [token]);

  const handleResend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!resendEmail.trim() || resendBusy) return;
    setResendBusy(true);
    setResendNotice(null);
    try {
      const res = await authService.resendVerification(resendEmail.trim());
      setResendNotice(res.message);
    } catch (error) {
      const err = isAxiosError<{ error?: string }>(error) ? error : undefined;
      setResendNotice(err?.response?.data?.error || "Could not send a verification link right now.");
    } finally {
      setResendBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-[440px] rounded-2xl border border-border bg-card p-7 sm:p-8 shadow-sm space-y-6">
        <Link href="/" className="inline-flex">
          <Wordmark />
        </Link>

        {status === "verifying" && (
          <div className="flex flex-col items-start gap-3">
            <Loader2 className="size-8 animate-spin text-primary" />
            <h1 className="text-xl font-bold text-foreground">Confirming your email</h1>
            <p className="text-sm text-muted-foreground">{message}</p>
          </div>
        )}

        {status === "verified" && (
          <div className="space-y-4">
            <div className="grid size-11 place-items-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Email verified</h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {verifiedEmail ? (
                  <>
                    <span className="font-semibold text-foreground">{verifiedEmail}</span> is now active. Sign in to complete your onboarding setup.
                  </>
                ) : (
                  message
                )}
              </p>
            </div>
            <Link
              href="/login?verified=1"
              className={buttonVariants({ size: "lg", className: "w-full h-11 rounded-xl font-semibold" })}
            >
              Sign In & Continue <ArrowRight className="ml-1.5 size-4" />
            </Link>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-4">
            <div className="grid size-11 place-items-center rounded-2xl bg-rose-500/10 text-rose-500">
              <AlertCircle className="size-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Verification failed</h1>
              <p className="mt-1.5 text-sm text-muted-foreground">{message}</p>
            </div>

            <Link
              href="/login"
              className={buttonVariants({ variant: "outline", className: "w-full h-10 rounded-xl font-semibold" })}
            >
              Already verified? Sign In
            </Link>

            <form onSubmit={handleResend} className="space-y-3 pt-3 border-t border-border">
              <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                Need a fresh verification link?
              </label>
              <Input
                type="email"
                required
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                placeholder="you@institution.edu"
                className="h-11 rounded-xl"
              />
              <Button type="submit" disabled={resendBusy} className="w-full h-11 rounded-xl">
                <RefreshCw className={`mr-1.5 size-4 ${resendBusy ? "animate-spin" : ""}`} />
                {resendBusy ? "Sending..." : "Resend Verification Link"}
              </Button>
              {resendNotice && (
                <p role="status" className="text-xs font-medium text-foreground">
                  {resendNotice}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground text-sm">Loading verification...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
