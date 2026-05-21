"use client";

/* ═══════ Step 1 — Personal Information (v2 — AI Summary, Validation, Tone) ═══════ */
import React, { useState, useMemo, useCallback } from "react";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { FormField } from "../shared/FormField";
import { AISuggestionPanel } from "../shared/AISuggestionPanel";
import { User, Mail, Phone, MapPin, Globe, FileText, Sparkles } from "lucide-react";
import { LinkedinIcon as Linkedin, GithubIcon as Github } from "../shared/BrandIcons";
import { useAISuggestions } from "../../hooks/useAISuggestions";
import type { ResumeActions } from "../../hooks/useResumeState";
import type { SummaryTone } from "../../types/resume";

interface PersonalInfoStepProps {
  actions: ResumeActions;
}

function IconInput({
  icon: Icon,
  ...props
}: { icon: React.ElementType } & React.ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        <Icon className="w-4 h-4" />
      </div>
      <Input {...props} className={`h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] pl-10 focus:border-indigo-400 focus:ring-indigo-400/20 transition-all ${props.className || ""}`} />
    </div>
  );
}

const TONE_OPTIONS: { value: SummaryTone; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "👔" },
  { value: "enthusiastic", label: "Enthusiastic", emoji: "🚀" },
  { value: "technical", label: "Technical", emoji: "⚙️" },
];

export function PersonalInfoStep({ actions }: PersonalInfoStepProps) {
  const { data, updatePersonal } = actions;
  const p = data.personalInfo;

  const [showAISummary, setShowAISummary] = useState(false);
  const [selectedTone, setSelectedTone] = useState<SummaryTone>("professional");

  // Validation
  const emailError = useMemo(() => {
    if (!p.email) return undefined;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(p.email) ? undefined : "Please enter a valid email address";
  }, [p.email]);

  const emailSuccess = useMemo(() => {
    if (!p.email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(p.email);
  }, [p.email]);

  // AI Summary suggestions
  const skillNames = data.skills.map(s => s.name);
  const role = data.experience[0]?.role || "";
  const aiContext = useMemo(() => ({
    type: "summary" as const,
    skills: skillNames,
    role,
    tone: selectedTone,
  }), [skillNames.join(","), role, selectedTone]);

  const { suggestions, isLoading, fetchSuggestions, clearSuggestions } = useAISuggestions(aiContext);

  const handleAIOpen = useCallback(() => {
    setShowAISummary(true);
    fetchSuggestions();
  }, [fetchSuggestions]);

  const handleSelectSummary = useCallback((text: string) => {
    updatePersonal({ summary: text });
    setShowAISummary(false);
  }, [updatePersonal]);

  const wordCount = p.summary.split(/\s+/).filter(Boolean).length;
  const wordCountColor = wordCount === 0 ? "text-slate-400" : wordCount < 20 ? "text-amber-500" : wordCount <= 80 ? "text-emerald-500" : "text-rose-500";

  // Auto-clean LinkedIn URL
  const handleLinkedInChange = useCallback((value: string) => {
    // Clean up common prefixes
    let cleaned = value.trim();
    cleaned = cleaned.replace(/^https?:\/\/(www\.)?/i, "");
    updatePersonal({ linkedin: cleaned });
  }, [updatePersonal]);

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div>
        <h2 className="text-[18px] font-bold text-slate-900">Personal Information</h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Let&apos;s start with your basic details. This appears at the top of your resume.
        </p>
      </div>

      {/* Name Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="First Name" required tooltip="Your legal first name as it should appear on the resume">
          <IconInput
            icon={User}
            placeholder="John"
            value={p.firstName}
            onChange={(e) => updatePersonal({ firstName: e.target.value })}
          />
        </FormField>
        <FormField label="Last Name" required>
          <IconInput
            icon={User}
            placeholder="Doe"
            value={p.lastName}
            onChange={(e) => updatePersonal({ lastName: e.target.value })}
          />
        </FormField>
      </div>

      {/* Contact Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField label="Email Address" required error={emailError} success={emailSuccess}>
          <IconInput
            icon={Mail}
            type="email"
            placeholder="john@example.com"
            value={p.email}
            onChange={(e) => updatePersonal({ email: e.target.value })}
          />
        </FormField>
        <FormField label="Phone Number" required tooltip="Include country code for international applications">
          <IconInput
            icon={Phone}
            type="tel"
            placeholder="+91 98765 43210"
            value={p.phone}
            onChange={(e) => updatePersonal({ phone: e.target.value })}
          />
        </FormField>
      </div>

      {/* Location */}
      <FormField label="Location" hint="City, State or City, Country">
        <IconInput
          icon={MapPin}
          placeholder="Hyderabad, India"
          value={p.location}
          onChange={(e) => updatePersonal({ location: e.target.value })}
        />
      </FormField>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent" />

      {/* Links */}
      <div>
        <h3 className="text-[14px] font-semibold text-slate-800 mb-3 flex items-center gap-2">
          <Globe className="w-4 h-4 text-indigo-500" />
          Online Profiles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="LinkedIn" tooltip="Paste your full LinkedIn URL — we'll clean it up automatically">
            <IconInput
              icon={Linkedin}
              placeholder="linkedin.com/in/johndoe"
              value={p.linkedin}
              onChange={(e) => handleLinkedInChange(e.target.value)}
            />
          </FormField>
          <FormField label="GitHub">
            <IconInput
              icon={Github}
              placeholder="github.com/johndoe"
              value={p.github}
              onChange={(e) => updatePersonal({ github: e.target.value })}
            />
          </FormField>
          <FormField label="Portfolio">
            <IconInput
              icon={Globe}
              placeholder="johndoe.dev"
              value={p.portfolio}
              onChange={(e) => updatePersonal({ portfolio: e.target.value })}
            />
          </FormField>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent" />

      {/* Professional Summary */}
      <FormField
        label="Professional Summary"
        required
        aiPowered
        hint="Write 2-4 sentences highlighting your key strengths, experience, and career goals. Use action verbs."
      >
        <div className="space-y-3">
          {/* Tone Selector + AI Button */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-medium text-slate-400">Tone:</span>
              {TONE_OPTIONS.map(({ value, label, emoji }) => (
                <button
                  key={value}
                  onClick={() => setSelectedTone(value)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium border transition-all duration-200 ${
                    selectedTone === value
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-500 border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  {emoji} {label}
                </button>
              ))}
            </div>
            <button
              onClick={handleAIOpen}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-[11px] font-bold shadow-md shadow-violet-500/20 transition-all duration-200 disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              {isLoading ? "Generating..." : "✨ AI Write Summary"}
            </button>
          </div>

          {/* AI Suggestion Panel */}
          <AISuggestionPanel
            suggestions={suggestions}
            isLoading={isLoading}
            isOpen={showAISummary}
            onSelect={handleSelectSummary}
            onRegenerate={fetchSuggestions}
            onClose={() => { setShowAISummary(false); clearSuggestions(); }}
            label="AI Summary Suggestions"
          />

          {/* Textarea */}
          <div className="relative">
            <div className="absolute left-3 top-3 text-slate-400">
              <FileText className="w-4 h-4" />
            </div>
            <Textarea
              placeholder="Passionate software developer with experience in building scalable web applications using React and Node.js. Proven track record of delivering high-quality code and collaborating with cross-functional teams..."
              value={p.summary}
              onChange={(e) => updatePersonal({ summary: e.target.value })}
              className="min-h-[120px] resize-y rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] pl-10 focus:border-indigo-400 focus:ring-indigo-400/20 transition-all"
            />
            {/* Word count with color indicator */}
            <div className={`absolute right-3 bottom-3 text-[11px] font-semibold ${wordCountColor}`}>
              {wordCount} / 80 words
            </div>
          </div>

          {/* Word count progress bar */}
          <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                wordCount === 0 ? "bg-slate-200" : wordCount < 20 ? "bg-amber-400" : wordCount <= 80 ? "bg-emerald-400" : "bg-rose-400"
              }`}
              style={{ width: `${Math.min((wordCount / 80) * 100, 100)}%` }}
            />
          </div>
        </div>
      </FormField>
    </div>
  );
}
