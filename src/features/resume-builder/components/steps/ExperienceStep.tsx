"use client";

/* ═══════ Step 3 — Experience (v2 — DnD, AI Bullets, Quality Indicator) ═══════ */
import React, { useState, useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { FormField } from "../shared/FormField";
import { EntryCard } from "../shared/EntryCard";
import { AISuggestionPanel } from "../shared/AISuggestionPanel";
import { Plus, Briefcase, Sparkles, X, Lightbulb, Circle } from "lucide-react";
import { generateId } from "../../types/resume";
import { analyzeBulletQuality, ACTION_VERBS } from "../../utils/aiTemplates";
import { useAISuggestions } from "../../hooks/useAISuggestions";
import type { ResumeActions } from "../../hooks/useResumeState";

interface ExperienceStepProps {
  actions: ResumeActions;
}

const inputClass = "h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all";

const ACTION_VERB_SUGGESTIONS = [
  ...ACTION_VERBS.technical.slice(0, 4),
  ...ACTION_VERBS.results.slice(0, 4),
];

const QUALITY_COLORS = {
  strong: "bg-emerald-500",
  medium: "bg-amber-500",
  weak: "bg-slate-300",
};

export function ExperienceStep({ actions }: ExperienceStepProps) {
  const { data, addExperience, updateExperience, removeExperience,
    addExperienceBullet, updateExperienceBullet, removeExperienceBullet,
    reorderExperience } = actions;

  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [showAIBullets, setShowAIBullets] = useState<string | null>(null);

  const handleAdd = () => {
    addExperience({
      id: generateId(),
      company: "",
      role: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    });
  };

  const handleDuplicate = (exp: typeof data.experience[0]) => {
    addExperience({
      ...exp,
      id: generateId(),
      company: exp.company + " (Copy)",
      bullets: [...exp.bullets],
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
      reorderExperience(dragIndex, toIdx);
    }
    setDragIndex(null);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = "1";
    setDragIndex(null);
  };

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[18px] font-bold text-slate-900">Work Experience</h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Add your work experience, internships, or volunteering roles.
          </p>
        </div>
        <Button
          onClick={handleAdd}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-9 px-4 text-[13px] shadow-md shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Experience
        </Button>
      </div>

      {/* Fresher Notice */}
      {data.experience.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60"
        >
          <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-[13px] font-semibold text-amber-800">No experience yet? That&apos;s okay!</p>
            <p className="text-[12px] text-amber-600 mt-0.5 leading-relaxed">
              As a fresher, you can skip this section. Focus on adding strong projects and skills instead.
              Your ATS score will adjust accordingly.
            </p>
          </div>
        </motion.div>
      )}

      {/* Entries */}
      <AnimatePresence mode="popLayout">
        {data.experience.map((exp, idx) => (
          <ExperienceEntry
            key={exp.id}
            exp={exp}
            idx={idx}
            totalCount={data.experience.length}
            onUpdate={(field, value) => updateExperience(exp.id, { [field]: value })}
            onRemove={() => removeExperience(exp.id)}
            onDuplicate={() => handleDuplicate(exp)}
            onAddBullet={(text) => addExperienceBullet(exp.id, text)}
            onUpdateBullet={(i, text) => updateExperienceBullet(exp.id, i, text)}
            onRemoveBullet={(i) => removeExperienceBullet(exp.id, i)}
            showAI={showAIBullets === exp.id}
            onToggleAI={() => setShowAIBullets(showAIBullets === exp.id ? null : exp.id)}
            draggable={data.experience.length > 1}
            onDragStart={handleDragStart(idx)}
            onDragOver={handleDragOver}
            onDrop={handleDrop(idx)}
            onDragEnd={handleDragEnd}
          />
        ))}
      </AnimatePresence>

      {/* Empty State */}
      {data.experience.length === 0 && (
        <button
          onClick={handleAdd}
          className="w-full py-12 rounded-2xl border-2 border-dashed border-indigo-200/60 bg-indigo-50/20 hover:bg-indigo-50/50 hover:border-indigo-300/60 transition-all duration-300 group"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-100/60 text-indigo-500 group-hover:bg-indigo-100 group-hover:scale-110 transition-all duration-300">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-semibold text-slate-700">Add work experience</p>
              <p className="text-[12px] text-slate-400 mt-0.5">Include internships, part-time jobs, or volunteering</p>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}

/* ── Extracted Experience Entry Component for AI context ── */
function ExperienceEntry({
  exp, idx, totalCount, onUpdate, onRemove, onDuplicate,
  onAddBullet, onUpdateBullet, onRemoveBullet,
  showAI, onToggleAI,
  draggable, onDragStart, onDragOver, onDrop, onDragEnd,
}: {
  exp: { id: string; company: string; role: string; location: string; startDate: string; endDate: string; current: boolean; bullets: string[] };
  idx: number;
  totalCount: number;
  onUpdate: (field: string, value: string | boolean) => void;
  onRemove: () => void;
  onDuplicate: () => void;
  onAddBullet: (text: string) => void;
  onUpdateBullet: (i: number, text: string) => void;
  onRemoveBullet: (i: number) => void;
  showAI: boolean;
  onToggleAI: () => void;
  draggable: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
}) {
  const aiContext = useMemo(() => ({
    type: "bullet" as const,
    role: exp.role,
    company: exp.company,
  }), [exp.role, exp.company]);

  const { suggestions, isLoading, fetchSuggestions, clearSuggestions } = useAISuggestions(aiContext);

  const handleAIOpen = useCallback(() => {
    onToggleAI();
    if (!showAI) fetchSuggestions();
  }, [showAI, fetchSuggestions, onToggleAI]);

  return (
    <EntryCard
      title={exp.company || "New Experience"}
      subtitle={exp.role || undefined}
      badge={exp.current ? "Current" : undefined}
      index={idx}
      onRemove={onRemove}
      onDuplicate={onDuplicate}
      defaultExpanded={totalCount <= 2}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Company / Organization" required>
          <Input
            placeholder="Tech Corp Inc."
            value={exp.company}
            onChange={(e) => onUpdate("company", e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="Role / Title" required>
          <Input
            placeholder="Software Developer Intern"
            value={exp.role}
            onChange={(e) => onUpdate("role", e.target.value)}
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField label="Location">
        <Input
          placeholder="Hyderabad, India"
          value={exp.location}
          onChange={(e) => onUpdate("location", e.target.value)}
          className={inputClass}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Start Date">
          <Input
            type="month"
            value={exp.startDate}
            onChange={(e) => onUpdate("startDate", e.target.value)}
            className={inputClass}
          />
        </FormField>
        <FormField label="End Date">
          <div className="space-y-2">
            <Input
              type="month"
              value={exp.endDate}
              disabled={exp.current}
              onChange={(e) => onUpdate("endDate", e.target.value)}
              className={`${inputClass} ${exp.current ? "opacity-50" : ""}`}
            />
            <label className="flex items-center gap-2 text-[12px] text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) => {
                  onUpdate("current", e.target.checked);
                  if (e.target.checked) onUpdate("endDate", "");
                }}
                className="rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
              />
              Currently working here
            </label>
          </div>
        </FormField>
      </div>

      {/* Bullet Points */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[13px] font-semibold text-slate-700 tracking-tight">
            Key Achievements / Responsibilities
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={handleAIOpen}
              disabled={isLoading}
              className="flex items-center gap-1 text-[11px] font-bold text-violet-600 hover:text-violet-700 transition-colors disabled:opacity-50"
            >
              <Sparkles className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} />
              ✨ AI Generate
            </button>
            <button
              onClick={() => onAddBullet("")}
              className="flex items-center gap-1 text-[12px] font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <Plus className="w-3 h-3" /> Add Point
            </button>
          </div>
        </div>

        {/* AI Suggestion Panel */}
        <AISuggestionPanel
          suggestions={suggestions}
          isLoading={isLoading}
          isOpen={showAI}
          onSelect={(text) => {
            const emptyIdx = exp.bullets.findIndex(b => !b.trim());
            if (emptyIdx >= 0) {
              onUpdateBullet(emptyIdx, text);
            } else {
              onAddBullet(text);
            }
          }}
          onRegenerate={fetchSuggestions}
          onClose={() => { onToggleAI(); clearSuggestions(); }}
          label="AI Bullet Suggestions"
        />

        {/* Action Verb Suggestions */}
        <div className="flex flex-wrap gap-1.5">
          <span className="text-[11px] text-slate-400 font-medium mr-1 self-center">
            <Sparkles className="w-3 h-3 inline mr-0.5" />
            Start with:
          </span>
          {ACTION_VERB_SUGGESTIONS.map((verb) => (
            <button
              key={verb}
              onClick={() => {
                const emptyIdx = exp.bullets.findIndex((b) => !b.trim());
                if (emptyIdx >= 0) {
                  onUpdateBullet(emptyIdx, verb + " ");
                } else {
                  onAddBullet(verb + " ");
                }
              }}
              className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-[11px] font-medium text-indigo-600 hover:bg-indigo-100 transition-colors"
            >
              {verb}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {exp.bullets.map((bullet, bIdx) => {
            const quality = bullet.trim() ? analyzeBulletQuality(bullet) : null;
            return (
              <motion.div
                key={bIdx}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="space-y-1"
              >
                <div className="flex items-start gap-2">
                  {/* Quality indicator dot */}
                  <div className="mt-4 shrink-0" title={quality?.feedback}>
                    <Circle
                      className={`w-2.5 h-2.5 fill-current ${
                        quality ? QUALITY_COLORS[quality.score] : "bg-slate-300"
                      } ${quality?.score === "strong" ? "text-emerald-500" : quality?.score === "medium" ? "text-amber-500" : "text-slate-300"}`}
                    />
                  </div>
                  <Input
                    placeholder="Developed a REST API that improved response time by 40%..."
                    value={bullet}
                    onChange={(e) => onUpdateBullet(bIdx, e.target.value)}
                    className={`${inputClass} flex-1`}
                  />
                  {exp.bullets.length > 1 && (
                    <button
                      onClick={() => onRemoveBullet(bIdx)}
                      className="mt-2.5 p-1 rounded-md text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {/* Quality feedback */}
                {quality && bullet.trim() && quality.score !== "strong" && (
                  <p className="text-[10px] text-slate-400 pl-6 italic">
                    💡 {quality.feedback}
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </EntryCard>
  );
}
