"use client";

/* ═══════ Step 4 — Skills (v2 — AI Suggestions, Bulk Add, Trending) ═══════ */
import React, { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { SkillTag } from "../shared/SkillTag";
import { Plus, Cpu, Sparkles, Flame, ListPlus } from "lucide-react";
import { generateId } from "../../types/resume";
import type { SkillCategory, SkillProficiency } from "../../types/resume";
import { SKILL_CATEGORY_LABELS, PROFICIENCY_LABELS } from "../../types/resume";
import { getRelatedSkillSuggestions, TRENDING_SKILLS } from "../../utils/aiTemplates";
import type { ResumeActions } from "../../hooks/useResumeState";

interface SkillsStepProps {
  actions: ResumeActions;
}

const QUICK_SKILLS: Record<SkillCategory, string[]> = {
  language: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Go", "Rust", "SQL", "HTML", "CSS"],
  framework: ["React", "Next.js", "Node.js", "Express", "Django", "Spring Boot", "Angular", "Vue.js", "FastAPI", "TailwindCSS"],
  tool: ["Git", "Docker", "Kubernetes", "AWS", "Firebase", "Linux", "VS Code", "Figma", "Postman", "Jira"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "DynamoDB", "Supabase"],
  soft: ["Leadership", "Communication", "Problem Solving", "Teamwork", "Time Management", "Adaptability"],
  other: ["REST APIs", "GraphQL", "CI/CD", "Agile", "Unit Testing", "System Design"],
};

const inputClass = "h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all";

export function SkillsStep({ actions }: SkillsStepProps) {
  const { data, addSkill, removeSkill } = actions;
  const [newSkill, setNewSkill] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("language");
  const [selectedProficiency, setSelectedProficiency] = useState<SkillProficiency>("intermediate");
  const [showBulkAdd, setShowBulkAdd] = useState(false);
  const [bulkText, setBulkText] = useState("");

  const handleAddSkill = () => {
    const name = newSkill.trim();
    if (!name) return;
    if (data.skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
    addSkill({
      id: generateId(),
      name,
      category: selectedCategory,
      proficiency: selectedProficiency,
    });
    setNewSkill("");
  };

  const handleQuickAdd = (name: string) => {
    if (data.skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
    addSkill({
      id: generateId(),
      name,
      category: selectedCategory,
      proficiency: selectedProficiency,
    });
  };

  const handleBulkAdd = () => {
    const names = bulkText.split(",").map(s => s.trim()).filter(Boolean);
    for (const name of names) {
      if (!data.skills.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        addSkill({
          id: generateId(),
          name,
          category: selectedCategory,
          proficiency: selectedProficiency,
        });
      }
    }
    setBulkText("");
    setShowBulkAdd(false);
  };

  const existingNames = new Set(data.skills.map((s) => s.name.toLowerCase()));

  // AI-suggested related skills
  const aiSuggestions = useMemo(() => {
    return getRelatedSkillSuggestions(data.skills.map(s => s.name), 6);
  }, [data.skills]);

  // Group skills by category for display
  const groupedSkills = Object.entries(SKILL_CATEGORY_LABELS).map(([cat, label]) => ({
    category: cat as SkillCategory,
    label,
    skills: data.skills.filter((s) => s.category === cat),
  })).filter((g) => g.skills.length > 0);

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div>
        <h2 className="text-[18px] font-bold text-slate-900">Skills</h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Add your technical and soft skills. Categorize them for better ATS readability.
        </p>
      </div>

      {/* Add Skill Form */}
      <div className="p-5 rounded-2xl border border-indigo-100/60 bg-white space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <Input
              placeholder="Type a skill name..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
              className={inputClass}
            />
          </div>
          <Button
            onClick={handleAddSkill}
            disabled={!newSkill.trim()}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-11 px-5 text-[13px] shadow-md shadow-indigo-500/20 disabled:opacity-40"
          >
            <Plus className="w-4 h-4 mr-1" /> Add
          </Button>
          <button
            onClick={() => setShowBulkAdd(!showBulkAdd)}
            className={`p-2.5 rounded-xl border transition-all ${showBulkAdd ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-white border-slate-200 text-slate-400 hover:text-indigo-500 hover:border-indigo-200"}`}
            title="Bulk add skills"
          >
            <ListPlus className="w-4 h-4" />
          </button>
        </div>

        {/* Bulk Add */}
        {showBulkAdd && (
          <div className="space-y-2 p-3 rounded-xl bg-indigo-50/40 border border-indigo-100/50">
            <p className="text-[11px] font-medium text-indigo-600">Paste comma-separated skills:</p>
            <div className="flex gap-2">
              <Input
                placeholder="React, Node.js, Docker, PostgreSQL..."
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleBulkAdd()}
                className={inputClass + " flex-1"}
              />
              <Button
                onClick={handleBulkAdd}
                disabled={!bulkText.trim()}
                className="rounded-xl bg-indigo-600 text-white h-11 px-4 text-[12px] disabled:opacity-40"
              >
                Add All
              </Button>
            </div>
          </div>
        )}

        {/* Category & Proficiency Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-slate-600">Category</label>
            <div className="flex flex-wrap gap-1.5">
              {(Object.entries(SKILL_CATEGORY_LABELS) as [SkillCategory, string][]).map(([cat, label]) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[12px] font-semibold text-slate-600">Proficiency</label>
            <div className="flex flex-wrap gap-1.5">
              {(Object.entries(PROFICIENCY_LABELS) as [SkillProficiency, string][]).map(([prof, label]) => (
                <button
                  key={prof}
                  onClick={() => setSelectedProficiency(prof)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                    selectedProficiency === prof
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Add Suggestions */}
        <div className="space-y-1.5">
          <span className="text-[12px] font-semibold text-slate-600 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Quick Add — {SKILL_CATEGORY_LABELS[selectedCategory]}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_SKILLS[selectedCategory].map((skill) => {
              const alreadyAdded = existingNames.has(skill.toLowerCase());
              const isTrending = TRENDING_SKILLS.has(skill.toLowerCase());
              return (
                <button
                  key={skill}
                  disabled={alreadyAdded}
                  onClick={() => handleQuickAdd(skill)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                    alreadyAdded
                      ? "bg-emerald-50 border-emerald-200 text-emerald-500 cursor-not-allowed opacity-60"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600"
                  }`}
                >
                  {alreadyAdded ? "✓ " : "+ "}
                  {skill}
                  {isTrending && !alreadyAdded && (
                    <Flame className="w-2.5 h-2.5 inline ml-0.5 text-amber-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Suggestions */}
        {aiSuggestions.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-indigo-50">
            <span className="text-[12px] font-semibold text-violet-600 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              ✨ AI Suggested — Based on your skills
            </span>
            <div className="flex flex-wrap gap-1.5">
              {aiSuggestions.map((skill) => {
                const alreadyAdded = existingNames.has(skill.toLowerCase());
                return (
                  <button
                    key={skill}
                    disabled={alreadyAdded}
                    onClick={() => handleQuickAdd(skill)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                      alreadyAdded
                        ? "bg-emerald-50 border-emerald-200 text-emerald-500 cursor-not-allowed opacity-60"
                        : "bg-violet-50 border-violet-200 text-violet-600 hover:bg-violet-100 hover:border-violet-300"
                    }`}
                  >
                    {alreadyAdded ? "✓" : "+"} {skill}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Skills Display */}
      {groupedSkills.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-[14px] font-semibold text-slate-800 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-500" />
            Your Skills ({data.skills.length})
          </h3>

          {groupedSkills.map(({ category, label, skills }) => (
            <div key={category} className="space-y-2">
              <p className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {skills.map((skill) => (
                    <SkillTag
                      key={skill.id}
                      name={skill.name}
                      proficiency={skill.proficiency}
                      onRemove={() => removeSkill(skill.id)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {data.skills.length === 0 && (
        <div className="py-8 text-center">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-50 text-indigo-400 mb-3">
            <Cpu className="w-6 h-6" />
          </div>
          <p className="text-[14px] text-slate-500">
            No skills added yet. Use quick-add or type your own above.
          </p>
        </div>
      )}
    </div>
  );
}
