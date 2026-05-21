"use client";

/* ═══════ Skill Tag v2 — Trending, Tooltip, Improved Animations ═══════ */
import { motion } from "framer-motion";
import { X, Flame } from "lucide-react";
import type { SkillProficiency } from "../../types/resume";
import { PROFICIENCY_LABELS } from "../../types/resume";
import { TRENDING_SKILLS } from "../../utils/aiTemplates";

const PROFICIENCY_COLORS: Record<SkillProficiency, string> = {
  beginner: "bg-slate-50 border-slate-200 text-slate-600",
  intermediate: "bg-blue-50 border-blue-200 text-blue-700",
  advanced: "bg-indigo-50 border-indigo-200 text-indigo-700",
  expert: "bg-violet-50 border-violet-200 text-violet-700",
};

const PROFICIENCY_DOTS: Record<SkillProficiency, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
  expert: 4,
};

interface SkillTagProps {
  name: string;
  proficiency: SkillProficiency;
  onRemove: () => void;
}

export function SkillTag({ name, proficiency, onRemove }: SkillTagProps) {
  const dots = PROFICIENCY_DOTS[proficiency];
  const isTrending = TRENDING_SKILLS.has(name.toLowerCase());

  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[12px] font-medium transition-all duration-200 group/tag cursor-default ${PROFICIENCY_COLORS[proficiency]}`}
      title={`${PROFICIENCY_LABELS[proficiency]} proficiency`}
    >
      {/* Proficiency dots */}
      <span className="flex gap-0.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className={`w-1 h-1 rounded-full ${
              i < dots ? "bg-current opacity-80" : "bg-current opacity-20"
            }`}
          />
        ))}
      </span>

      {name}

      {/* Trending badge */}
      {isTrending && (
        <span className="inline-flex items-center gap-0.5 px-1 py-0 rounded bg-amber-50 border border-amber-200/60 text-[9px] font-bold text-amber-600">
          <Flame className="w-2.5 h-2.5" />
        </span>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="ml-0.5 p-0.5 rounded-md hover:bg-black/5 transition-colors opacity-0 group-hover/tag:opacity-100"
        aria-label={`Remove ${name}`}
      >
        <X className="w-3 h-3" />
      </button>
    </motion.span>
  );
}
