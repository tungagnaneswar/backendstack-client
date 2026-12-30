import { Check } from "lucide-react";
import type { InterviewerPersonality } from "../services/voiceInterviewService";
import css from "./studio.module.css";

const styles: Record<string, [string, string]> = {
  friendly_conversational: ["Conversational", "Easygoing and curious"],
  professional: ["Professional", "Structured and formal"],
  friendly_mentor: ["Mentor", "Patient and supportive"],
  strict_technical: ["Technical", "Direct and precise"],
};

export function PersonalitySelector({ disabled, personalities, selectedId, onSelect }: {
  disabled: boolean;
  personalities: InterviewerPersonality[];
  selectedId: string;
  onSelect: (voice: InterviewerPersonality) => void;
}) {
  return (
    <fieldset disabled={disabled} className={css.voices}>
      <legend>Interviewer style</legend>
      <div>
        {personalities.map(p => {
          const [label, hint] = styles[p.id] ?? [p.name, p.tagline];
          return <label key={p.id}>
            <input type="radio" name="interviewer" checked={selectedId === p.id}
              value={p.id} onChange={() => onSelect(p)} />
            <span>{label}<small>{hint}</small></span>
            <i aria-hidden><Check size={14} strokeWidth={3} /></i>
          </label>;
        })}
      </div>
    </fieldset>
  );
}
