"use client";

import { CheckCircle2, Sparkles, Square, Volume2 } from "lucide-react";
import type { InterviewerPersonality } from "../services/voiceInterviewService";

interface PersonalitySelectorProps {
  personalities: InterviewerPersonality[];
  selectedId: string;
  previewingId: string | null;
  speechSupported: boolean;
  onSelect: (personality: InterviewerPersonality) => void;
  onPreview: (personality: InterviewerPersonality) => void;
}

export function PersonalitySelector({
  personalities,
  selectedId,
  previewingId,
  speechSupported,
  onSelect,
  onPreview,
}: PersonalitySelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-full content-start">
      {personalities.map((p) => {
        const isSelected = p.id === selectedId;
        const isPreviewing = p.id === previewingId;
        return (
          <div
            key={p.id}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            onClick={() => onSelect(p)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(p);
              }
            }}
            className={`group relative rounded-2xl border p-4 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
              isSelected
                ? "bg-primary/[0.06] border-primary shadow-sm ring-1 ring-primary/30"
                : "bg-card/80 border-border hover:border-primary/45 hover:bg-muted/20"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-sm font-bold text-foreground leading-tight">{p.name}</h3>
                    {p.isDefault && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/25">
                        <Sparkles className="w-2.5 h-2.5" />
                        Default · Breeze
                      </span>
                    )}
                    {!p.isDefault && p.tagline && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-muted text-muted-foreground border border-border">
                        {p.tagline}
                      </span>
                    )}
                  </div>
                </div>
                {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" />}
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-1 pt-0.5">
                {p.characteristics.slice(0, 3).map((trait) => (
                  <span
                    key={trait}
                    className="px-2 py-0.5 rounded-md bg-muted/60 border border-border/70 text-[10px] font-medium text-foreground/85"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-border/70 flex items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-2 text-muted-foreground truncate">
                <span>Formality: {p.formalityLevel}</span>
                <span>·</span>
                <span>{p.speakingSpeedLabel}</span>
              </div>

              {speechSupported && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreview(p);
                  }}
                  aria-label={isPreviewing ? `Stop ${p.name} voice preview` : `Preview ${p.name} voice`}
                  className={`shrink-0 px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                    isPreviewing
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {isPreviewing ? (
                    <>
                      <Square className="w-3 h-3 fill-current" /> Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3 text-primary" /> Preview
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
