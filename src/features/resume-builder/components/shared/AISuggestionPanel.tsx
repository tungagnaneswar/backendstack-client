"use client";

/* ═══════ AI Suggestion Panel — Reusable Dropdown ═══════ */
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, X, Check } from "lucide-react";

interface AISuggestionPanelProps {
  suggestions: string[];
  isLoading: boolean;
  isOpen: boolean;
  onSelect: (suggestion: string) => void;
  onRegenerate: () => void;
  onClose: () => void;
  label?: string;
  /** Whether to show suggestions as chips (short) or cards (long text) */
  variant?: "chip" | "card";
}

export function AISuggestionPanel({
  suggestions,
  isLoading,
  isOpen,
  onSelect,
  onRegenerate,
  onClose,
  label = "AI Suggestions",
  variant = "card",
}: AISuggestionPanelProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 rounded-2xl border border-violet-200/60 bg-gradient-to-b from-violet-50/80 via-white to-indigo-50/30 shadow-lg shadow-violet-500/5 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-violet-100/50">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-6 h-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 opacity-20 animate-pulse" />
              <Sparkles className="w-3.5 h-3.5 text-violet-600 relative z-10" />
            </div>
            <span className="text-[12px] font-bold text-violet-700 uppercase tracking-wider">
              {label}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={onRegenerate}
              disabled={isLoading}
              className="p-1.5 rounded-lg text-violet-400 hover:text-violet-600 hover:bg-violet-100/50 transition-all disabled:opacity-40"
              title="Regenerate suggestions"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100/50 transition-all"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 space-y-2 max-h-[280px] overflow-y-auto">
          {isLoading ? (
            /* Loading Skeleton */
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className={`rounded-xl bg-violet-100/40 ${variant === "chip" ? "h-8" : "h-16"}`} />
                </div>
              ))}
            </div>
          ) : suggestions.length > 0 ? (
            variant === "chip" ? (
              /* Chip variant */
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => onSelect(suggestion)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-violet-200/60 text-[12px] font-medium text-violet-700 hover:bg-violet-50 hover:border-violet-300 transition-all duration-200 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-violet-400 group-hover:bg-violet-600 transition-colors" />
                    {suggestion}
                    <Check className="w-3 h-3 opacity-0 group-hover:opacity-100 text-violet-500 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            ) : (
              /* Card variant */
              <div className="space-y-2">
                {suggestions.map((suggestion, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.3 }}
                    onClick={() => onSelect(suggestion)}
                    className="w-full text-left p-3 rounded-xl bg-white border border-violet-100/60 hover:border-violet-300 hover:shadow-sm hover:bg-violet-50/30 transition-all duration-200 group"
                  >
                    <p className="text-[12.5px] text-slate-700 leading-relaxed line-clamp-3 group-hover:text-slate-900">
                      {suggestion}
                    </p>
                    <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Check className="w-3 h-3 text-violet-500" />
                      <span className="text-[10px] font-semibold text-violet-500">Click to use</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-4">
              <p className="text-[12px] text-slate-400">No suggestions available. Try regenerating.</p>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
