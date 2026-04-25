"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState, useActionState } from "react";
import { loginAdmin } from "@/modules/auth/auth.controller";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(loginAdmin, undefined);

  return (
    <div className="min-h-screen flex">
      {/* Left: Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-neutral-950 relative overflow-hidden items-center justify-center p-16">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-violet-900/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-to-tl from-blue-900/15 to-transparent rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative text-center max-w-md"
        >
          <Link href="/" className="inline-flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <span className="text-neutral-900 font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-semibold text-white tracking-tight">
              Gnanadhan
            </span>
          </Link>

          <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
            The platform powering India&apos;s education revolution
          </h2>
          <p className="text-neutral-400 leading-relaxed">
            AI-powered tools for students, schools, colleges, and career success. Join thousands of institutions already on Gnanadhan.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-neutral-800">
            {[
              { value: "100+", label: "Institutions" },
              { value: "50K+", label: "Students" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-[12px] text-neutral-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-16 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[400px]"
        >
          {/* Mobile logo */}
          <Link
            href="/"
            className="lg:hidden flex items-center gap-2.5 mb-10"
          >
            <div className="w-8 h-8 rounded-xl bg-neutral-900 flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="font-semibold text-[17px] tracking-tight">
              Gnanadhan
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-[14px] text-neutral-500 mb-8">
            Sign in to your account to continue
          </p>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button
              variant="outline"
              className="h-11 rounded-xl border-neutral-200 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-xl border-neutral-200 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <Separator className="flex-1" />
            <span className="text-[12px] text-neutral-400 font-medium">
              or continue with email
            </span>
            <Separator className="flex-1" />
          </div>

          {/* Email/Password Form */}
          <form className="space-y-4" action={formAction}>
            {state?.error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-[13px] font-medium">
                {state.error}
              </div>
            )}
            <div>
              <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                Email
              </label>
              <Input
                name="email"
                type="email"
                required
                placeholder="you@institution.edu"
                className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] font-medium text-neutral-700">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-[12px] text-neutral-500 hover:text-neutral-700 transition-colors"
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
                  className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isPending}
              className="w-full h-11 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-[14px] font-medium mt-2"
            >
              {isPending ? "Signing In..." : "Sign In"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <p className="text-center text-[13px] text-neutral-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/contact"
              className="text-neutral-900 font-medium hover:underline underline-offset-4"
            >
              Get started
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
