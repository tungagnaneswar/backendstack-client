"use client";

/* ═══════ ATS Score Gauge v2 — Animated Counter, Fix-This, Section Rings ═══════ */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { calculateATSScore, getScoreColor, getScoreLabel, getTipPriorityColor } from "../utils/atsScorer";
import { ShieldAlert, ChevronDown, ChevronUp, Sparkles, CheckCircle2, ArrowRight, AlertTriangle, AlertCircle, Info } from "lucide-react";
import { STEP_LABELS } from "../types/resume";
import type { ResumeData, ResumeStep, ATSTipPriority } from "../types/resume";

interface ATSScoreGaugeProps {
  data: ResumeData;
  onNavigateToStep?: (step: ResumeStep) => void;
}

const PRIORITY_ICONS: Record<ATSTipPriority, React.ReactNode> = {
  critical: <AlertTriangle className="w-3 h-3 text-rose-500 shrink-0" />,
  recommended: <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />,
  "nice-to-have": <Info className="w-3 h-3 text-indigo-400 shrink-0" />,
};

export function ATSScoreGauge({ data, onNavigateToStep }: ATSScoreGaugeProps) {
  const result = calculateATSScore(data);
  const [isOpen, setIsOpen] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated score counter
  useEffect(() => {
    const target = result.overall;
    let current = animatedScore;
    const diff = target - current;
    const steps = 20;
    const increment = diff / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      if (step >= steps) {
        setAnimatedScore(target);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current + increment * step));
      }
    }, 30);

    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.overall]);

  // SVG parameters
  const color = getScoreColor(result.overall);

  return (
    <div className="rounded-2xl border border-indigo-100/60 bg-white/95 backdrop-blur-sm shadow-md overflow-hidden transition-all duration-300">
      {/* Header / Clickable Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 focus:outline-none hover:bg-indigo-50/20 transition-colors"
      >
        <div className="flex items-center gap-3">
          {/* Small Gauge */}
          <div className="relative flex items-center justify-center shrink-0 w-12 h-12">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke="#f1f5f9"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r="18"
                stroke={color}
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 18}
                strokeDashoffset={2 * Math.PI * 18 * (1 - result.overall / 100)}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <span className="absolute text-[12px] font-extrabold text-slate-800 leading-none">
              {animatedScore}
            </span>
          </div>

          <div className="text-left">
            <h4 className="text-[13px] font-bold text-slate-800">ATS Score Analysis</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-[11px] font-semibold text-slate-500">
                {getScoreLabel(result.overall)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {result.overall < 75 && (
            <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-[10px] font-bold text-amber-600">
              <ShieldAlert className="w-3 h-3" /> {result.tips.length} issues
            </span>
          )}
          {result.overall >= 90 && (
            <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-600">
              🎉 Excellent!
            </span>
          )}
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </button>

      {/* Expandable Breakdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-indigo-50/50 bg-slate-50/30 overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {/* Detailed Breakdown with mini rings */}
              <div className="space-y-2">
                <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Score Breakdown
                </h5>
                <div className="grid grid-cols-2 gap-2">
                  {result.sections.map((s) => {
                    const pct = s.maxScore > 0 ? s.score / s.maxScore : 0;
                    const sectionColor = pct >= 0.9 ? "#10b981" : pct >= 0.5 ? "#f59e0b" : "#ef4444";
                    return (
                      <div
                        key={s.label}
                        className="p-2.5 rounded-xl bg-white border border-indigo-50/40 flex items-center gap-2"
                      >
                        {/* Mini section ring */}
                        <div className="relative w-8 h-8 shrink-0">
                          <svg className="w-8 h-8 transform -rotate-90">
                            <circle cx="16" cy="16" r="12" stroke="#f1f5f9" strokeWidth="3" fill="transparent" />
                            <circle
                              cx="16" cy="16" r="12"
                              stroke={sectionColor}
                              strokeWidth="3"
                              fill="transparent"
                              strokeDasharray={2 * Math.PI * 12}
                              strokeDashoffset={2 * Math.PI * 12 * (1 - pct)}
                              strokeLinecap="round"
                              className="transition-all duration-500"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium text-slate-500 truncate block">
                            {s.label}
                          </span>
                          <span className="text-[11px] font-bold text-slate-800">
                            {s.score}/{s.maxScore}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optimization Recommendations with priority and fix buttons */}
              {result.tips.length > 0 ? (
                <div className="space-y-2">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    How to improve your score:
                  </h5>
                  <div className="max-h-[200px] overflow-y-auto pr-1 space-y-1.5">
                    {result.tips.map((tipObj, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-[11px] text-slate-600 leading-normal group/tip p-1.5 rounded-lg hover:bg-white transition-colors"
                      >
                        {PRIORITY_ICONS[tipObj.priority]}
                        <span className="flex-1">{tipObj.text}</span>
                        {onNavigateToStep && tipObj.step !== "review" && (
                          <button
                            onClick={() => onNavigateToStep(tipObj.step)}
                            className="shrink-0 flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 opacity-0 group-hover/tip:opacity-100 transition-all"
                          >
                            Fix <ArrowRight className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-[11px] font-semibold text-emerald-800">
                    Perfect! You have solved all high-priority recommendations.
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
