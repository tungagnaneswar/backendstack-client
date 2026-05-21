"use client";

/* ═══════ Step Navigator v2 — Tooltips, Pulse, Mobile Pills, Completion Ring ═══════ */
import React from "react";
import { motion } from "framer-motion";
import { Check, User, GraduationCap, Briefcase, Cpu, FolderGit2, ShieldCheck } from "lucide-react";
import type { ResumeStep } from "../types/resume";
import { STEP_ORDER, STEP_LABELS, STEP_DESCRIPTIONS } from "../types/resume";

interface StepNavigatorProps {
  currentStep: ResumeStep;
  onChangeStep: (step: ResumeStep) => void;
  completedSteps: Set<ResumeStep>;
}

const STEP_ICONS: Record<ResumeStep, React.ComponentType<{ className?: string }>> = {
  personal: User,
  education: GraduationCap,
  experience: Briefcase,
  skills: Cpu,
  projects: FolderGit2,
  review: ShieldCheck,
};

export function StepNavigator({ currentStep, onChangeStep, completedSteps }: StepNavigatorProps) {
  const currentIndex = STEP_ORDER.indexOf(currentStep);

  return (
    <div className="w-full">
      {/* Desktop — full horizontal stepper */}
      <div className="hidden sm:block relative py-6 px-4 sm:px-6">
        <div className="relative flex items-center justify-between max-w-4xl mx-auto">
          {/* Background connecting bar */}
          <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-slate-100 -translate-y-1/2 z-0" />

          {/* Animated active progress bar */}
          <div className="absolute top-1/2 left-8 right-8 h-0.5 -translate-y-1/2 z-0 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
              initial={{ width: "0%" }}
              animate={{
                width: `${(currentIndex / (STEP_ORDER.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </div>

          {/* Step nodes */}
          {STEP_ORDER.map((step, idx) => {
            const Icon = STEP_ICONS[step];
            const isCompleted = completedSteps.has(step);
            const isActive = currentStep === step;
            const isVisited = idx < currentIndex;
            const isNextIncomplete = idx === currentIndex + 1 && !completedSteps.has(step);

            return (
              <button
                key={step}
                onClick={() => onChangeStep(step)}
                className="relative z-10 flex flex-col items-center group focus:outline-none"
                title={`${STEP_LABELS[step]}: ${STEP_DESCRIPTIONS[step]}`}
              >
                {/* Pulse ring on next incomplete step */}
                {isNextIncomplete && (
                  <span className="absolute inset-0 w-10 h-10 rounded-full bg-indigo-400/20 animate-ping" />
                )}

                {/* Step circle */}
                <motion.div
                  animate={{
                    scale: isActive ? 1.15 : 1,
                    backgroundColor: isActive
                      ? "#4f46e5"
                      : isCompleted || isVisited
                      ? "#10b981"
                      : "#ffffff",
                    borderColor: isActive
                      ? "#4f46e5"
                      : isCompleted || isVisited
                      ? "#10b981"
                      : "#e2e8f0",
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-slate-400 group-hover:border-indigo-400 transition-colors shadow-sm"
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Icon
                      className={`w-5 h-5 transition-colors ${
                        isActive
                          ? "text-white"
                          : isCompleted || isVisited
                          ? "text-white"
                          : "text-slate-400 group-hover:text-indigo-500"
                      }`}
                    />
                  )}
                </motion.div>

                {/* Label */}
                <span
                  className={`absolute top-12 whitespace-nowrap text-[11px] font-bold tracking-tight transition-all duration-300 ${
                    isActive
                      ? "text-indigo-600 scale-105"
                      : "text-slate-400 group-hover:text-slate-600"
                  }`}
                >
                  {STEP_LABELS[step]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile — horizontal scrollable pills */}
      <div className="sm:hidden overflow-x-auto scrollbar-hide px-2 py-3">
        <div className="flex gap-2 min-w-max">
          {STEP_ORDER.map((step, idx) => {
            const Icon = STEP_ICONS[step];
            const isActive = currentStep === step;
            const isCompleted = completedSteps.has(step);
            const isVisited = idx < currentIndex;

            return (
              <button
                key={step}
                onClick={() => onChangeStep(step)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-semibold whitespace-nowrap border transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/25"
                    : isCompleted || isVisited
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-white text-slate-500 border-slate-200 hover:border-indigo-200"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Icon className="w-3.5 h-3.5" />
                )}
                {STEP_LABELS[step]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
