"use client";

/* ═══════ Step 5 — Projects (v2 — DnD, AI Descriptions, Tech Autocomplete) ═══════ */
import React, { useState, useMemo, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { Button } from "@/shared/ui/button";
import { FormField } from "../shared/FormField";
import { EntryCard } from "../shared/EntryCard";
import { AISuggestionPanel } from "../shared/AISuggestionPanel";
import { Plus, FolderGit2, X, Link as LinkIcon, Sparkles } from "lucide-react";
import { GithubIcon as Github } from "../shared/BrandIcons";
import { generateId } from "../../types/resume";
import { useAISuggestions } from "../../hooks/useAISuggestions";
import type { ResumeActions } from "../../hooks/useResumeState";

interface ProjectsStepProps {
  actions: ResumeActions;
}

const inputClass = "h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all";

export function ProjectsStep({ actions }: ProjectsStepProps) {
  const {
    data,
    addProject,
    updateProject,
    removeProject,
    addProjectTech,
    removeProjectTech,
    reorderProjects,
  } = actions;

  // Local state for tech inputs per project
  const [techInputs, setTechInputs] = useState<Record<string, string>>({});
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [showAIDesc, setShowAIDesc] = useState<string | null>(null);

  const handleAdd = () => {
    addProject({
      id: generateId(),
      name: "",
      description: "",
      techStack: [],
      liveUrl: "",
      githubUrl: "",
      startDate: "",
      endDate: "",
    });
  };

  const handleDuplicate = (proj: typeof data.projects[0]) => {
    addProject({
      ...proj,
      id: generateId(),
      name: proj.name + " (Copy)",
      techStack: [...proj.techStack],
    });
  };

  const handleAddTech = (projectId: string) => {
    const tech = (techInputs[projectId] || "").trim();
    if (!tech) return;
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;
    
    // Prevent duplicate tech stack tags
    if (project.techStack.some((t) => t.toLowerCase() === tech.toLowerCase())) {
      setTechInputs((prev) => ({ ...prev, [projectId]: "" }));
      return;
    }

    addProjectTech(projectId, tech);
    setTechInputs((prev) => ({ ...prev, [projectId]: "" }));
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
      reorderProjects(dragIndex, toIdx);
    }
    setDragIndex(null);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = "1";
    setDragIndex(null);
  };

  // Get existing skills for tech autocomplete
  const existingSkillNames = data.skills.map(s => s.name);

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[18px] font-bold text-slate-900">Projects</h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Showcase your best projects, including academic, personal, or open-source work.
          </p>
        </div>
        <Button
          onClick={handleAdd}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-9 px-4 text-[13px] shadow-md shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Project
        </Button>
      </div>

      {/* Entries */}
      <AnimatePresence mode="popLayout">
        {data.projects.map((proj, idx) => (
          <ProjectEntry
            key={proj.id}
            proj={proj}
            idx={idx}
            totalCount={data.projects.length}
            existingSkills={existingSkillNames}
            techInput={techInputs[proj.id] || ""}
            onTechInputChange={(val) => setTechInputs(prev => ({ ...prev, [proj.id]: val }))}
            onAddTech={() => handleAddTech(proj.id)}
            onRemoveTech={(tech) => removeProjectTech(proj.id, tech)}
            onUpdate={(field, value) => updateProject(proj.id, { [field]: value })}
            onRemove={() => removeProject(proj.id)}
            onDuplicate={() => handleDuplicate(proj)}
            showAI={showAIDesc === proj.id}
            onToggleAI={() => setShowAIDesc(showAIDesc === proj.id ? null : proj.id)}
            draggable={data.projects.length > 1}
            onDragStart={handleDragStart(idx)}
            onDragOver={handleDragOver}
            onDrop={handleDrop(idx)}
            onDragEnd={handleDragEnd}
          />
        ))}
      </AnimatePresence>

      {/* Empty State */}
      {data.projects.length === 0 && (
        <button
          onClick={handleAdd}
          className="w-full py-12 rounded-2xl border-2 border-dashed border-indigo-200/60 bg-indigo-50/20 hover:bg-indigo-50/50 hover:border-indigo-300/60 transition-all duration-300 group"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-100/60 text-indigo-500 group-hover:bg-indigo-100 group-hover:scale-110 transition-all duration-300">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-semibold text-slate-700">Add your first project</p>
              <p className="text-[12px] text-slate-400 mt-0.5">Show off what you&apos;ve built and engineered</p>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}

/* ── Extracted Project Entry Component for AI context ── */
function ProjectEntry({
  proj, idx, totalCount, existingSkills,
  techInput, onTechInputChange, onAddTech, onRemoveTech,
  onUpdate, onRemove, onDuplicate,
  showAI, onToggleAI,
  draggable, onDragStart, onDragOver, onDrop, onDragEnd,
}: {
  proj: { id: string; name: string; description: string; techStack: string[]; liveUrl: string; githubUrl: string; startDate: string; endDate: string };
  idx: number;
  totalCount: number;
  existingSkills: string[];
  techInput: string;
  onTechInputChange: (val: string) => void;
  onAddTech: () => void;
  onRemoveTech: (tech: string) => void;
  onUpdate: (field: string, value: string) => void;
  onRemove: () => void;
  onDuplicate: () => void;
  showAI: boolean;
  onToggleAI: () => void;
  draggable: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
}) {
  const aiContext = useMemo(() => ({
    type: "project-description" as const,
    skills: proj.techStack.length > 0 ? proj.techStack : existingSkills.slice(0, 5),
    currentText: proj.description,
  }), [proj.techStack, proj.description, existingSkills]);

  const { suggestions, isLoading, fetchSuggestions, clearSuggestions } = useAISuggestions(aiContext);

  const handleAIOpen = useCallback(() => {
    onToggleAI();
    if (!showAI) fetchSuggestions();
  }, [showAI, fetchSuggestions, onToggleAI]);

  // Tech autocomplete from existing skills
  const techSuggestions = existingSkills.filter(
    s => !proj.techStack.some(t => t.toLowerCase() === s.toLowerCase())
  );

  const wordCount = proj.description.split(/\s+/).filter(Boolean).length;

  return (
    <EntryCard
      title={proj.name || "New Project"}
      subtitle={proj.techStack.length > 0 ? proj.techStack.join(" • ") : undefined}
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
        <FormField label="Project Name" required>
          <Input
            placeholder="E-Commerce Platform"
            value={proj.name}
            onChange={(e) => onUpdate("name", e.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField label="Date Range" hint="e.g. Month, Year or duration">
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="month"
              value={proj.startDate}
              onChange={(e) => onUpdate("startDate", e.target.value)}
              className={inputClass}
            />
            <Input
              type="month"
              value={proj.endDate}
              onChange={(e) => onUpdate("endDate", e.target.value)}
              className={inputClass}
            />
          </div>
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="GitHub Repository URL">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Github className="w-4 h-4" />
            </div>
            <Input
              placeholder="github.com/username/project"
              value={proj.githubUrl}
              onChange={(e) => onUpdate("githubUrl", e.target.value)}
              className={`${inputClass} pl-10`}
            />
          </div>
        </FormField>

        <FormField label="Live Demo URL">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <LinkIcon className="w-4 h-4" />
            </div>
            <Input
              placeholder="project-demo.com"
              value={proj.liveUrl}
              onChange={(e) => onUpdate("liveUrl", e.target.value)}
              className={`${inputClass} pl-10`}
            />
          </div>
        </FormField>
      </div>

      {/* Description with AI */}
      <FormField
        label="Project Description"
        required
        aiPowered
        hint="Explain the problem solved, tools used, and your key achievements (15+ words for a strong ATS score)."
      >
        <div className="space-y-2">
          <div className="flex justify-end">
            <button
              onClick={handleAIOpen}
              disabled={isLoading}
              className="flex items-center gap-1 text-[11px] font-bold text-violet-600 hover:text-violet-700 transition-colors disabled:opacity-50"
            >
              <Sparkles className={`w-3 h-3 ${isLoading ? "animate-spin" : ""}`} />
              ✨ AI Improve
            </button>
          </div>

          <AISuggestionPanel
            suggestions={suggestions}
            isLoading={isLoading}
            isOpen={showAI}
            onSelect={(text) => {
              onUpdate("description", text);
              onToggleAI();
            }}
            onRegenerate={fetchSuggestions}
            onClose={() => { onToggleAI(); clearSuggestions(); }}
            label="AI Description Suggestions"
          />

          <div className="relative">
            <Textarea
              placeholder="Built a full-stack e-commerce application supporting secure payments, user reviews, and real-time inventory management..."
              value={proj.description}
              onChange={(e) => onUpdate("description", e.target.value)}
              className="min-h-[100px] resize-y rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all"
            />
            <div className={`absolute right-3 bottom-3 text-[11px] font-semibold ${
              wordCount === 0 ? "text-slate-400" : wordCount < 15 ? "text-amber-500" : "text-emerald-500"
            }`}>
              {wordCount} words
            </div>
          </div>
        </div>
      </FormField>

      {/* Tech Stack Tags */}
      <div className="space-y-2">
        <label className="text-[13px] font-semibold text-slate-700 tracking-tight">
          Technologies Used
        </label>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Input
              placeholder="Type a technology (e.g. Next.js) and press Add"
              value={techInput}
              onChange={(e) => onTechInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onAddTech();
                }
              }}
              className={inputClass}
              list={`tech-list-${proj.id}`}
            />
            {/* Tech autocomplete from skills */}
            <datalist id={`tech-list-${proj.id}`}>
              {techSuggestions.map(s => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>
          <Button
            type="button"
            onClick={onAddTech}
            disabled={!techInput.trim()}
            className="rounded-xl bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-600 h-11 px-4 text-[13px]"
          >
            Add
          </Button>
        </div>

        {/* Quick add from existing skills */}
        {techSuggestions.length > 0 && proj.techStack.length < 5 && (
          <div className="flex flex-wrap gap-1 pt-1">
            <span className="text-[10px] text-slate-400 self-center mr-1">From your skills:</span>
            {techSuggestions.slice(0, 6).map(skill => (
              <button
                key={skill}
                onClick={() => {
                  if (!proj.techStack.some(t => t.toLowerCase() === skill.toLowerCase())) {
                    onTechInputChange("");
                    // Directly add the tech
                    // We need to use the parent handler
                    onTechInputChange(skill);
                    setTimeout(() => onAddTech(), 0);
                  }
                }}
                className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-50 border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all"
              >
                + {skill}
              </button>
            ))}
          </div>
        )}

        {proj.techStack.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {proj.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50/60 border border-indigo-100/60 text-[12px] font-medium text-indigo-700"
              >
                {tech}
                <button
                  type="button"
                  onClick={() => onRemoveTech(tech)}
                  className="p-0.5 rounded-md hover:bg-indigo-100 text-indigo-500 hover:text-indigo-700 transition-colors"
                  aria-label={`Remove ${tech}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-400 italic flex items-center gap-1 pt-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Add at least 2 technologies to boost your score!
          </p>
        )}
      </div>
    </EntryCard>
  );
}
