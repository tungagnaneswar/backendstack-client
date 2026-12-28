"use client";

import { Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Separator } from "@/shared/ui/separator";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { isAxiosError } from "axios";
import { Wordmark } from "@/shared/components/layout/wordmark";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { loginDestination } from "@/shared/lib/redirect";
import { useAuth } from "@/shared/context/AuthContext";
import { authService } from "@/shared/services/authService";

function LoginFormContent() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isAuthenticated, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  const verifiedBanner = searchParams.get("verified") === "1";
  const resetBanner = searchParams.get("reset") === "1";

  useEffect(() => {
    if (isAuthenticated) {
      const redirect = searchParams.get("redirect");
      router.replace(loginDestination(redirect, user?.role, user?.onboardingCompleted));
    }
  }, [isAuthenticated, user, router, searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);
    setUnverifiedEmail(null);
    setResendMessage(null);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      await login({ email, password });
    } catch (error) {
      const err = isAxiosError<{ error?: string; code?: string }>(error) ? error : undefined;
      if (err?.response?.data?.code === "EMAIL_NOT_VERIFIED" || err?.response?.status === 403) {
        setUnverifiedEmail(email);
      }
      const errorMessage =
        err?.response?.data?.error ||
        (!err?.response
          ? "Unable to connect to server. Please verify your network connection."
          : "Failed to sign in. Please verify your credentials.");
      setError(errorMessage);
    } finally {
      setIsPending(false);
    }
  };

  const handleResendVerification = async () => {
    if (!unverifiedEmail || resending) return;
    setResending(true);
    setResendMessage(null);
    try {
      const res = await authService.resendVerification(unverifiedEmail);
      setResendMessage(res.message);
    } catch (error) {
      const err = isAxiosError<{ error?: string }>(error) ? error : undefined;
      setResendMessage(err?.response?.data?.error || "Unable to resend verification link right now.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left: Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-teal-950 dark:bg-card/95 border-r border-border relative overflow-hidden items-center justify-center p-16">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative text-center max-w-md"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 mb-8 backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-[12px] font-bold text-white tracking-wider uppercase">
              Java Backend Community
            </span>
          </div>

          <Link href="/" className="flex items-center justify-center gap-3 mb-8 group">
            <Wordmark inverse />
          </Link>

          <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-5 leading-tight">
            Learn with other{" "}
            <span className="text-teal-300">
              Java developers.
            </span>
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-10 font-normal">
            Study Java, SQL and system design at your own pace. Review examples and prepare for backend interviews.
          </p>
        </motion.div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-16 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-[400px]"
        >
          <Link href="/" className="lg:hidden flex items-center gap-2.5 mb-8 group">
            <Wordmark />
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-[15px] text-muted-foreground mb-8 font-medium">
            Sign in to your account to continue your journey.
          </p>

          {(verifiedBanner || resetBanner) && !error && (
            <div role="status" className="mb-6 p-3.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 rounded-2xl text-sm font-medium flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {verifiedBanner
                  ? "Email verified! Sign in to continue."
                  : "Password updated! Sign in with your new password."}
              </span>
            </div>
          )}

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <Button
              variant="outline"
              className="h-12 rounded-2xl border-border text-[14px] font-bold text-foreground hover:bg-secondary hover:border-border/80 transition-all"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-2xl border-border text-[14px] font-bold text-foreground hover:bg-secondary hover:border-border/80 transition-all"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <Separator className="flex-1 bg-border" />
            <span className="text-[12px] text-muted-foreground font-bold uppercase tracking-widest">
              or use email
            </span>
            <Separator className="flex-1 bg-border" />
          </div>

          {/* Email/Password Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-2xl text-[14px] font-semibold space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span>{error}</span>
                </div>
                {unverifiedEmail && (
                  <div className="pt-1 flex flex-col gap-1.5">
                    <button
                      type="button"
                      disabled={resending}
                      onClick={handleResendVerification}
                      className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-primary hover:underline"
                    >
                      <RefreshCw className={`size-3.5 ${resending ? "animate-spin" : ""}`} />
                      {resending ? "Sending verification link..." : "Resend verification email"}
                    </button>
                    {resendMessage && (
                      <p className="text-xs font-medium text-foreground">{resendMessage}</p>
                    )}
                  </div>
                )}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[13px] font-bold text-foreground/80 ml-1 uppercase tracking-wider">
                Email Address
              </label>
              <Input
                name="email"
                type="email"
                required
                placeholder="you@institution.edu"
                className="h-12 rounded-2xl border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 text-[15px] px-5 transition-all"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[13px] font-bold text-foreground/80 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[12px] font-bold text-primary hover:text-primary/80 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  name="password"
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-12 rounded-2xl border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 text-[15px] px-5 pr-12 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-[15px] font-semibold shadow-xs transition-all mt-4"
            >
              {isPending ? "Signing In..." : "Sign In"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <p className="text-center text-[14px] text-muted-foreground mt-8 font-medium">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-primary font-bold hover:underline underline-offset-4"
            >
              Create one now
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground text-sm">Loading...</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
