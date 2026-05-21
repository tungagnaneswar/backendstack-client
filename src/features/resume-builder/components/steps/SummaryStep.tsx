"use client";

/* ═══════ Step 6 — Review & Download (v2 — Interactive Tips, JSON Export/Import) ═══════ */
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { calculateATSScore, getScoreColor, getScoreLabel, getTipPriorityColor } from "../../utils/atsScorer";
import { CheckCircle2, AlertCircle, FileDown, ShieldCheck, Printer, RefreshCw, Download, Upload, ArrowRight, AlertTriangle, Info } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { STEP_LABELS } from "../../types/resume";
import type { ResumeActions } from "../../hooks/useResumeState";
import type { ResumeStep, ATSTipPriority } from "../../types/resume";

interface SummaryStepProps {
  actions: ResumeActions;
  onDownload: () => void;
  onNavigateToStep?: (step: ResumeStep) => void;
}

const PRIORITY_ICONS: Record<ATSTipPriority, React.ReactNode> = {
  critical: <AlertTriangle className="w-3 h-3 text-rose-500" />,
  recommended: <AlertCircle className="w-3 h-3 text-amber-500" />,
  "nice-to-have": <Info className="w-3 h-3 text-indigo-400" />,
};

export function SummaryStep({ actions, onDownload, onNavigateToStep }: SummaryStepProps) {
  const { data, resetResume } = actions;
  const result = calculateATSScore(data);
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animated score counter
  useEffect(() => {
    const target = result.overall;
    const duration = 1200;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setAnimatedScore(target);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [result.overall]);

  // JSON export
  const handleExportJSON = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.personalInfo.firstName || "Resume"}_${data.personalInfo.lastName || ""}_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // JSON import
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target?.result as string);
        if (imported.personalInfo && imported.education) {
          // Valid resume data
          if (confirm("This will replace all current data. Continue?")) {
            // Use the state hook's dispatch mechanism
            localStorage.setItem("gnanadhan_resume_data", JSON.stringify(imported));
            window.location.reload();
          }
        } else {
          alert("Invalid resume data format.");
        }
      } catch {
        alert("Could not parse the file. Ensure it's a valid JSON export.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div>
        <h2 className="text-[18px] font-bold text-slate-900">Review & Download</h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Your resume is ready! Review the ATS analysis below and download your optimized PDF.
        </p>
      </div>

      {/* Main Score Board */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="p-6 rounded-2xl border border-indigo-100/60 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 flex flex-col md:flex-row items-center gap-6"
      >
        <div className="relative flex items-center justify-center shrink-0">
          {/* Circular score gauge */}
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="#e2e8f0"
              strokeWidth="8"
              fill="transparent"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke={getScoreColor(result.overall)}
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 40}
              initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - result.overall / 100) }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-[24px] font-extrabold text-slate-800 leading-none">
              {animatedScore}
            </span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
              ATS Score
            </span>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-1.5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <h3 className="text-[16px] font-bold text-slate-800">
              Analysis: {getScoreLabel(result.overall)}
            </h3>
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
              style={{
                borderColor: getScoreColor(result.overall) + "40",
                backgroundColor: getScoreColor(result.overall) + "10",
                color: getScoreColor(result.overall),
              }}
            >
              {result.overall >= 75 ? "ATS Ready" : "Needs Work"}
            </span>
          </div>
          <p className="text-[12.5px] text-slate-600 leading-relaxed max-w-md">
            {result.overall >= 75
              ? "Superb job! Your resume has high keyword density, strong action verbs, and complete profiles. It's highly optimized to pass applicant tracking systems."
              : result.overall >= 60
              ? "Good start, but you can get better results. Address some of the recommendations below to push your score above 75+ for a competitive edge."
              : "Your resume is missing some crucial parts that ATS systems look for. Follow the checklist below to improve your score and unlock better opportunities."}
          </p>
        </div>
      </motion.div>

      {/* Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button
          onClick={onDownload}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-12 text-[14px] font-bold shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
        >
          <FileDown className="w-5 h-5" /> Download ATS PDF
        </Button>
        <Button
          onClick={() => window.print()}
          variant="outline"
          className="rounded-xl border-indigo-100 hover:bg-indigo-50/40 text-slate-700 h-12 text-[14px] font-semibold"
        >
          <Printer className="w-4 h-4 mr-2" /> Direct Print
        </Button>
      </div>

      {/* Data Export / Import */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-100">
        <span className="text-[12px] font-medium text-slate-500">Data Backup:</span>
        <button
          onClick={handleExportJSON}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-200 text-[12px] font-medium text-slate-600 hover:text-indigo-600 transition-all"
        >
          <Download className="w-3.5 h-3.5" /> Export JSON
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-200 text-[12px] font-medium text-slate-600 hover:text-indigo-600 transition-all"
        >
          <Upload className="w-3.5 h-3.5" /> Import JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImportJSON}
          className="hidden"
        />
      </div>

      {/* Details checklist */}
      <div className="space-y-4">
        <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          ATS Performance Checklist
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {result.sections.map((section, sIdx) => {
            const pct = (section.score / section.maxScore) * 100;
            const isPerfect = pct >= 90;
            return (
              <motion.div
                key={section.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + sIdx * 0.06, duration: 0.3 }}
                className="p-4 rounded-xl border border-indigo-50 bg-white space-y-2.5 transition-colors duration-200 hover:border-indigo-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isPerfect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <span className="text-[13px] font-semibold text-slate-700">
                      {section.label}
                    </span>
                  </div>
                  <span className="text-[12px] font-bold text-slate-500">
                    {section.score} / {section.maxScore}
                  </span>
                </div>

                {/* mini progress bar */}
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + sIdx * 0.06, ease: "easeOut" }}
                    style={{
                      backgroundColor: isPerfect ? "#10b981" : "#f59e0b",
                    }}
                  />
                </div>

                {/* Section tips — now with priority and navigation */}
                {!isPerfect && section.tips.length > 0 && (
                  <div className="space-y-1.5 pt-1.5 border-t border-slate-50">
                    {section.tips.map((tipObj, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex items-start gap-2 group/tip"
                      >
                        {PRIORITY_ICONS[tipObj.priority]}
                        <span className="text-[11px] text-slate-500 leading-normal flex-1">
                          {tipObj.text}
                        </span>
                        {onNavigateToStep && tipObj.step !== "review" && (
                          <button
                            onClick={() => onNavigateToStep(tipObj.step)}
                            className="shrink-0 flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 opacity-0 group-hover/tip:opacity-100 transition-all"
                          >
                            Fix in {STEP_LABELS[tipObj.step]} <ArrowRight className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Danger Zone / Reset */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between p-4 rounded-xl border border-rose-100/60 bg-rose-50/10">
          <div>
            <p className="text-[12.5px] font-semibold text-rose-950">Reset Resume Builder</p>
            <p className="text-[11px] text-rose-600/80 mt-0.5">
              This will permanently delete all input data and start from a blank state.
            </p>
          </div>
          <Button
            onClick={() => {
              if (
                confirm(
                  "Are you sure you want to reset the resume builder? All progress will be lost."
                )
              ) {
                resetResume();
              }
            }}
            variant="ghost"
            className="rounded-xl text-rose-500 hover:text-rose-600 hover:bg-rose-100/40 text-[12px] h-9 px-3 shrink-0 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Start Fresh
          </Button>
        </div>
      </div>
    </div>
  );
}
