"use client";

/* ═══════ Reusable Form Field (v2 — Tooltips, Animation, AI Badge) ═══════ */
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Sparkles } from "lucide-react";

interface FormFieldProps {
  label: string;
  hint?: string;
  error?: string;
  success?: boolean;
  required?: boolean;
  aiPowered?: boolean;
  tooltip?: string;
  children: React.ReactNode;
}

export function FormField({
  label,
  hint,
  error,
  success,
  required,
  aiPowered,
  tooltip,
  children,
}: FormFieldProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="space-y-1.5">
      <label className="text-[13px] font-semibold text-slate-700 tracking-tight flex items-center gap-1.5">
        {label}
        {required && <span className="text-rose-400">*</span>}
        {aiPowered && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-200/50 text-[9px] font-bold text-violet-600 uppercase tracking-wider">
            <Sparkles className="w-2.5 h-2.5" />
            AI
          </span>
        )}
        {tooltip && (
          <span className="relative inline-flex">
            <button
              type="button"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
              className="p-0.5 rounded-full text-slate-300 hover:text-indigo-500 transition-colors"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 p-2.5 rounded-xl bg-slate-800 text-white text-[11px] leading-relaxed shadow-lg z-50 pointer-events-none"
                >
                  {tooltip}
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 bg-slate-800 rotate-45 -mt-1" />
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        )}
      </label>
      <div className={`transition-all duration-200 ${success ? "ring-1 ring-emerald-200 rounded-xl" : ""} ${error ? "ring-1 ring-rose-200 rounded-xl" : ""}`}>
        {children}
      </div>
      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[11px] text-rose-500 font-medium flex items-center gap-1"
          >
            <span className="w-1 h-1 rounded-full bg-rose-500" />
            {error}
          </motion.p>
        ) : hint ? (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[11px] text-slate-400 leading-relaxed"
          >
            {hint}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
