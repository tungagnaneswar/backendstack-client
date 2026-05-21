"use client";

/* ═══════ Step 2 — Education (v2 — DnD, Collapsible, AI Coursework) ═══════ */
import React, { useState, useCallback, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Button } from "@/shared/ui/button";
import { FormField } from "../shared/FormField";
import { EntryCard } from "../shared/EntryCard";
import { AISuggestionPanel } from "../shared/AISuggestionPanel";
import { Plus, GraduationCap, Sparkles } from "lucide-react";
import { generateId } from "../../types/resume";
import { getCourseworkSuggestions } from "../../utils/aiTemplates";
import type { ResumeActions } from "../../hooks/useResumeState";

interface EducationStepProps {
  actions: ResumeActions;
}

const inputClass = "h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all";

const DEGREE_PRESETS = [
  "Bachelor of Technology (B.Tech)",
  "Bachelor of Engineering (B.E.)",
  "Bachelor of Science (B.Sc)",
  "Bachelor of Arts (B.A.)",
  "Bachelor of Commerce (B.Com)",
  "Bachelor of Computer Applications (BCA)",
  "Master of Technology (M.Tech)",
  "Master of Science (M.Sc)",
  "Master of Business Administration (MBA)",
  "Master of Computer Applications (MCA)",
  "Ph.D.",
  "Diploma",
  "High School / 12th",
];

export function EducationStep({ actions }: EducationStepProps) {
  const { data, addEducation, updateEducation, removeEducation, reorderEducation } = actions;
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [showCourseworkAI, setShowCourseworkAI] = useState<string | null>(null);

  const handleAdd = () => {
    addEducation({
      id: generateId(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
      coursework: "",
      current: false,
    });
  };

  const handleDuplicate = (edu: typeof data.education[0]) => {
    addEducation({
      ...edu,
      id: generateId(),
      institution: edu.institution + " (Copy)",
    });
  };

  // DnD handlers
  const handleDragStart = (idx: number) => (e: React.DragEvent) => {
    setDragIndex(idx);
    e.dataTransfer.effectAllowed = "move";
    (e.target as HTMLElement).style.opacity = "0.5";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (toIdx: number) => (e: React.DragEvent) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== toIdx) {
      reorderEducation(dragIndex, toIdx);
    }
    setDragIndex(null);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = "1";
    setDragIndex(null);
  };

  // Coursework AI
  const getCoursework = useCallback((field: string) => {
    return getCourseworkSuggestions(field);
  }, []);

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[18px] font-bold text-slate-900">Education</h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Add your educational background, starting with the most recent.
          </p>
        </div>
        <Button
          onClick={handleAdd}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-9 px-4 text-[13px] shadow-md shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Education
        </Button>
      </div>

      {/* Entries */}
      <AnimatePresence mode="popLayout">
        {data.education.map((edu, idx) => {
          const courseworkSuggestions = edu.field ? getCoursework(edu.field) : [];

          return (
            <EntryCard
              key={edu.id}
              title={edu.institution || "New Education"}
              subtitle={edu.degree ? `${edu.degree} in ${edu.field}` : undefined}
              badge={edu.current ? "Current" : undefined}
              index={idx}
              onRemove={() => removeEducation(edu.id)}
              onDuplicate={() => handleDuplicate(edu)}
              defaultExpanded={data.education.length <= 2}
              draggable={data.education.length > 1}
              onDragStart={handleDragStart(idx)}
              onDragOver={handleDragOver}
              onDrop={handleDrop(idx)}
              onDragEnd={handleDragEnd}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Institution" required>
                  <Input
                    placeholder="University of Example"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="Degree" required tooltip="Select from presets or type your own">
                  <div className="space-y-2">
                    <Input
                      placeholder="Bachelor of Technology"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                      className={inputClass}
                      list={`degree-list-${edu.id}`}
                    />
                    <datalist id={`degree-list-${edu.id}`}>
                      {DEGREE_PRESETS.map((d) => (
                        <option key={d} value={d} />
                      ))}
                    </datalist>
                  </div>
                </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Field of Study" required>
                  <Input
                    placeholder="Computer Science"
                    value={edu.field}
                    onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="GPA / Percentage" hint="e.g., 8.5/10 or 85%">
                  <Input
                    placeholder="8.5 / 10"
                    value={edu.gpa}
                    onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Start Date">
                  <Input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField label="End Date"
                  error={edu.startDate && edu.endDate && edu.endDate < edu.startDate ? "End date must be after start date" : undefined}
                >
                  <div className="space-y-2">
                    <Input
                      type="month"
                      value={edu.endDate}
                      disabled={edu.current}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                      className={`${inputClass} ${edu.current ? "opacity-50" : ""}`}
                    />
                    <label className="flex items-center gap-2 text-[12px] text-slate-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={edu.current}
                        onChange={(e) =>
                          updateEducation(edu.id, { current: e.target.checked, endDate: "" })
                        }
                        className="rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                      />
                      Currently studying here
                    </label>
                  </div>
                </FormField>
              </div>

              {/* Relevant Coursework with AI Suggestions */}
              <FormField label="Relevant Coursework" hint="Comma-separated list of relevant courses" aiPowered>
                <div className="space-y-2">
                  <div className="flex gap-2 items-start">
                    <Textarea
                      placeholder="Data Structures, Algorithms, Web Development, Machine Learning..."
                      value={edu.coursework}
                      onChange={(e) => updateEducation(edu.id, { coursework: e.target.value })}
                      className="min-h-[70px] resize-y rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all flex-1"
                    />
                  </div>
                  {edu.field && (
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setShowCourseworkAI(showCourseworkAI === edu.id ? null : edu.id)}
                        className="flex items-center gap-1 text-[11px] font-medium text-violet-600 hover:text-violet-700"
                      >
                        <Sparkles className="w-3 h-3" />
                        {showCourseworkAI === edu.id ? "Hide suggestions" : "Suggest coursework"}
                      </button>

                      {showCourseworkAI === edu.id && courseworkSuggestions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {courseworkSuggestions.map((course) => {
                            const isAdded = edu.coursework.toLowerCase().includes(course.toLowerCase());
                            return (
                              <button
                                key={course}
                                disabled={isAdded}
                                onClick={() => {
                                  const sep = edu.coursework.trim() ? ", " : "";
                                  updateEducation(edu.id, { coursework: edu.coursework + sep + course });
                                }}
                                className={`px-2 py-0.5 rounded-lg text-[11px] font-medium border transition-all ${
                                  isAdded
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-500 cursor-not-allowed opacity-60"
                                    : "bg-white border-violet-200 text-violet-600 hover:bg-violet-50 hover:border-violet-300"
                                }`}
                              >
                                {isAdded ? "✓" : "+"} {course}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </FormField>
            </EntryCard>
          );
        })}
      </AnimatePresence>

      {/* Empty State */}
      {data.education.length === 0 && (
        <button
          onClick={handleAdd}
          className="w-full py-12 rounded-2xl border-2 border-dashed border-indigo-200/60 bg-indigo-50/20 hover:bg-indigo-50/50 hover:border-indigo-300/60 transition-all duration-300 group"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-100/60 text-indigo-500 group-hover:bg-indigo-100 group-hover:scale-110 transition-all duration-300">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-semibold text-slate-700">Add your first education</p>
              <p className="text-[12px] text-slate-400 mt-0.5">Click to add your school, college, or university</p>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
