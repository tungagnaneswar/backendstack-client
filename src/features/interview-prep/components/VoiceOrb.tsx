import { LoaderCircle, Mic, MicOff, Square } from "lucide-react";
import css from "./studio.module.css";

export type OrbPhase = "idle" | "listening" | "thinking" | "speaking" | "live";

interface VoiceOrbProps {
  phase: OrbPhase;
  audioLevel: number;
  onClick: () => void;
  disabled: boolean;
  live: boolean;
  muted: boolean;
}

export function VoiceOrb({ phase, audioLevel, onClick, disabled, live, muted }: VoiceOrbProps) {
  const recording = phase === "listening";
  const label = live ? (muted ? "Unmute" : "Mute") : recording ? "Stop and send" : "Start talking";
  const Icon = disabled ? LoaderCircle : live && muted ? MicOff : recording ? Square : Mic;
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={css.mic}
      aria-label={label} data-recording={recording || (live && !muted)}>
      <span style={{ transform: "scale(" + (1 + Math.min(audioLevel, 1) * .28) + ")" }} />
      <Icon size={30} className={disabled ? "motion-safe:animate-spin" : ""} aria-hidden />
      {disabled ? "Please wait" : label}
    </button>
  );
}
