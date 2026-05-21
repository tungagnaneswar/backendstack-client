"use client";

/* ═══════ Resume Builder Shell v2 — Transitions, Undo/Redo, Shortcuts, Progress ═══════ */
import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResumeState } from "../hooks/useResumeState";
import { StepNavigator } from "./StepNavigator";
import { ATSScoreGauge } from "./ATSScoreGauge";
import { ResumePreview } from "./ResumePreview";
import { PersonalInfoStep } from "./steps/PersonalInfoStep";
import { EducationStep } from "./steps/EducationStep";
import { ExperienceStep } from "./steps/ExperienceStep";
import { SkillsStep } from "./steps/SkillsStep";
import { ProjectsStep } from "./steps/ProjectsStep";
import { SummaryStep } from "./steps/SummaryStep";
import { downloadResumePDF, generateResumeHtml } from "../utils/pdfGenerator";
import type { ResumeStep } from "../types/resume";
import { STEP_ORDER } from "../types/resume";
import { ArrowLeft, ArrowRight, Eye, Edit3, Award, Undo2, Redo2, Save } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function ResumeBuilderShell() {
  const actions = useResumeState();
  const { data, canUndo, canRedo, undo, redo, completionPercentage } = actions;

  const [currentStep, setCurrentStep] = useState<ResumeStep>("personal");
  const [activeMobileTab, setActiveMobileTab] = useState<"edit" | "preview">("edit");
  const [saveIndicator, setSaveIndicator] = useState<"idle" | "saving" | "saved">("idle");

  const currentIndex = STEP_ORDER.indexOf(currentStep);

  // Determine completed steps dynamically
  const completedSteps = useMemo(() => {
    const completed = new Set<ResumeStep>();
    const p = data.personalInfo;

    // 1. Personal Info
    if (p.firstName.trim() && p.lastName.trim() && p.email.trim() && p.phone.trim()) {
      completed.add("personal");
    }

    // 2. Education
    if (
      data.education.length > 0 &&
      data.education.every((e) => e.institution.trim() && e.degree.trim() && e.field.trim())
    ) {
      completed.add("education");
    }

    // 3. Experience (Skippable)
    if (
      data.experience.length === 0 ||
      data.experience.every((e) => e.company.trim() && e.role.trim())
    ) {
      completed.add("experience");
    }

    // 4. Skills
    if (data.skills.length >= 3) {
      completed.add("skills");
    }

    // 5. Projects
    if (
      data.projects.length > 0 &&
      data.projects.every((pr) => pr.name.trim() && pr.description.trim())
    ) {
      completed.add("projects");
    }

    // 6. Review is always complete when reached
    if (currentStep === "review") {
      completed.add("review");
    }

    return completed;
  }, [data, currentStep]);

  // Auto-save indicator
  useEffect(() => {
    setSaveIndicator("saving");
    const timer = setTimeout(() => setSaveIndicator("saved"), 800);
    return () => clearTimeout(timer);
  }, [data]);

  useEffect(() => {
    if (saveIndicator === "saved") {
      const timer = setTimeout(() => setSaveIndicator("idle"), 2000);
      return () => clearTimeout(timer);
    }
  }, [saveIndicator]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Z — Undo
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        if (canUndo) undo();
      }
      // Ctrl+Shift+Z — Redo
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        if (canRedo) redo();
      }
      // Ctrl+→ — Next step
      if ((e.ctrlKey || e.metaKey) && e.key === "ArrowRight") {
        e.preventDefault();
        if (currentIndex < STEP_ORDER.length - 1) {
          setCurrentStep(STEP_ORDER[currentIndex + 1]);
        }
      }
      // Ctrl+← — Previous step
      if ((e.ctrlKey || e.metaKey) && e.key === "ArrowLeft") {
        e.preventDefault();
        if (currentIndex > 0) {
          setCurrentStep(STEP_ORDER[currentIndex - 1]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canUndo, canRedo, undo, redo, currentIndex]);

  const handleNext = () => {
    if (currentIndex < STEP_ORDER.length - 1) {
      setCurrentStep(STEP_ORDER[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentStep(STEP_ORDER[currentIndex - 1]);
    }
  };

  const handleDownload = () => {
    const htmlContent = generateResumeHtml(data);
    const fileName = `${data.personalInfo.firstName || "Resume"}_${data.personalInfo.lastName || ""}_CV`.trim();
    downloadResumePDF(htmlContent, fileName);
  };

  const handleNavigateToStep = useCallback((step: ResumeStep) => {
    setCurrentStep(step);
  }, []);

  // Step transition animation variants
  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -30 : 30,
      opacity: 0,
    }),
  };

  // Track direction for animations
  const [direction, setDirection] = useState(0);
  const handleStepChange = useCallback((step: ResumeStep) => {
    const newIndex = STEP_ORDER.indexOf(step);
    setDirection(newIndex > currentIndex ? 1 : -1);
    setCurrentStep(step);
  }, [currentIndex]);

  // Render Step Content
  const renderStepContent = () => {
    switch (currentStep) {
      case "personal":
        return <PersonalInfoStep actions={actions} />;
      case "education":
        return <EducationStep actions={actions} />;
      case "experience":
        return <ExperienceStep actions={actions} />;
      case "skills":
        return <SkillsStep actions={actions} />;
      case "projects":
        return <ProjectsStep actions={actions} />;
      case "review":
        return <SummaryStep actions={actions} onDownload={handleDownload} onNavigateToStep={handleNavigateToStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/40 via-white to-purple-50/40 pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-x-hidden">
      {/* Decorative Blob Elements */}
      <div className="fixed top-24 left-10 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-purple-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto space-y-6 relative z-10">
        {/* Page Title & Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-indigo-50 pb-6">
          <div>
            <h1 className="text-[28px] font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Award className="w-8 h-8 text-indigo-600" />
              ATS-Optimized Resume Builder
            </h1>
            <p className="text-[13.5px] text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Create a recruiter-ready resume in minutes. As you fill in the details, our live analyzer scores your content and suggests adjustments to score 75+ and pass applicant tracking systems easily.
            </p>
          </div>

          {/* Toolbar — Undo/Redo, Save, Progress */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Progress */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-500">{completionPercentage}%</span>
            </div>

            {/* Save indicator */}
            <AnimatePresence mode="wait">
              {saveIndicator !== "idle" && (
                <motion.span
                  key={saveIndicator}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${
                    saveIndicator === "saving"
                      ? "text-amber-600 bg-amber-50"
                      : "text-emerald-600 bg-emerald-50"
                  }`}
                >
                  <Save className={`w-3 h-3 ${saveIndicator === "saving" ? "animate-pulse" : ""}`} />
                  {saveIndicator === "saving" ? "Saving..." : "Saved ✓"}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Undo / Redo */}
            <div className="flex items-center gap-1 border border-slate-200 rounded-xl p-0.5 bg-white">
              <button
                onClick={undo}
                disabled={!canUndo}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                title="Undo (Ctrl+Z)"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-slate-200" />
              <button
                onClick={redo}
                disabled={!canRedo}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                title="Redo (Ctrl+Shift+Z)"
              >
                <Redo2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Step Navigator Progress Bar */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl border border-indigo-100/50 shadow-sm">
          <StepNavigator
            currentStep={currentStep}
            onChangeStep={handleStepChange}
            completedSteps={completedSteps}
          />
        </div>

        {/* Mobile View Toggle Tabs */}
        <div className="flex md:hidden items-center justify-center p-1 rounded-xl bg-slate-100 border border-slate-200/60 max-w-xs mx-auto">
          <button
            onClick={() => setActiveMobileTab("edit")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-[12.5px] font-bold transition-all ${
              activeMobileTab === "edit"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Edit3 className="w-4 h-4" /> Edit
          </button>
          <button
            onClick={() => setActiveMobileTab("preview")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-[12.5px] font-bold transition-all ${
              activeMobileTab === "preview"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Eye className="w-4 h-4" /> Live Preview
          </button>
        </div>

        {/* Grid layout: Left Form Column (55%) vs Right Live Preview Column (45%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Wizard Column */}
          <div
            className={`lg:col-span-7 space-y-6 ${
              activeMobileTab === "edit" ? "block" : "hidden md:block"
            }`}
          >
            {/* Actionable Form Card */}
            <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep}
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>

              {/* Step Actions Footer */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                <Button
                  disabled={currentIndex === 0}
                  onClick={() => {
                    setDirection(-1);
                    handleBack();
                  }}
                  variant="outline"
                  className="rounded-xl border-indigo-100 hover:bg-indigo-50/40 text-slate-700 h-11 px-5 text-[13px] font-semibold transition-all disabled:opacity-40"
                >
                  <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                </Button>

                {currentIndex < STEP_ORDER.length - 1 ? (
                  <Button
                    onClick={() => {
                      setDirection(1);
                      handleNext();
                    }}
                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white h-11 px-6 text-[13px] font-bold shadow-md shadow-indigo-500/20 flex items-center gap-1.5"
                  >
                    Next Step <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleDownload}
                    className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-11 px-6 text-[13px] font-bold shadow-md shadow-indigo-500/20"
                  >
                    Download CV
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Live Preview & ATS Indicator Column */}
          <div
            className={`lg:col-span-5 space-y-6 ${
              activeMobileTab === "preview" ? "block" : "hidden md:block lg:sticky lg:top-28"
            }`}
          >
            {/* ATS Score Indicator Widget */}
            <ATSScoreGauge data={data} onNavigateToStep={handleStepChange} />

            {/* Live Paper Preview Widget */}
            <ResumePreview data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
