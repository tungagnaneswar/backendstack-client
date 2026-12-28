"use client";

import { motion } from "framer-motion";
import { AudioLines, Bot, Mic, Sparkles } from "lucide-react";

export type OrbPhase = "idle" | "listening" | "thinking" | "speaking" | "live";

interface VoiceOrbProps {
  phase: OrbPhase;
  audioLevel: number;
  onClick?: () => void;
  disabled?: boolean;
}

export function VoiceOrb({ phase, audioLevel, onClick, disabled }: VoiceOrbProps) {
  const clamped = Math.max(0, Math.min(1, audioLevel));
  const scale =
    phase === "listening" || phase === "live"
      ? 1 + clamped * 0.22
      : phase === "speaking"
      ? 1.07 + clamped * 0.14
      : phase === "thinking"
      ? 0.98
      : 1;

  const haloGradient =
    phase === "listening"
      ? "from-sky-400/45 via-teal-400/35 to-emerald-400/40"
      : phase === "live"
      ? "from-emerald-400/50 via-teal-300/40 to-sky-400/45"
      : phase === "speaking"
      ? "from-cyan-400/50 via-teal-400/40 to-indigo-400/40"
      : phase === "thinking"
      ? "from-indigo-400/40 via-sky-400/35 to-teal-400/35"
      : "from-teal-400/25 via-sky-400/20 to-emerald-400/20";

  const coreGradient =
    phase === "listening"
      ? "from-sky-500 via-teal-500 to-emerald-500 shadow-teal-500/35"
      : phase === "live"
      ? "from-emerald-500 via-teal-500 to-cyan-500 shadow-emerald-500/35"
      : phase === "speaking"
      ? "from-cyan-500 via-teal-500 to-sky-500 shadow-cyan-500/35"
      : phase === "thinking"
      ? "from-indigo-500 via-sky-500 to-teal-500 shadow-sky-500/30"
      : "from-teal-500 via-emerald-500 to-sky-500 shadow-teal-500/25";

  return (
    <div className="relative inline-flex items-center justify-center py-3">
      {/* Smooth ambient Breeze-style aura */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute h-44 w-44 rounded-full bg-gradient-to-tr blur-2xl ${haloGradient}`}
        animate={{
          scale: phase === "idle" ? [1, 1.07, 1] : scale * 1.18,
          rotate: phase === "thinking" ? 360 : 0,
        }}
        transition={
          phase === "thinking"
            ? { duration: 4.5, repeat: Infinity, ease: "linear" }
            : phase === "idle"
            ? { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            : { type: "spring", stiffness: 200, damping: 18 }
        }
      />

      {/* Fluid wave ring */}
      {phase !== "idle" && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-32 w-32 rounded-full border border-teal-400/40"
          animate={{ scale: [1, 1.32 + clamped * 0.18], opacity: [0.65, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
        />
      )}

      <motion.button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label={
          phase === "listening"
            ? "Finish speaking turn"
            : phase === "live"
            ? "End live voice call"
            : "Start talking"
        }
        animate={{ scale }}
        whileHover={{ scale: scale * 1.04 }}
        whileTap={{ scale: scale * 0.96 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br text-white shadow-2xl ring-4 ring-background/90 transition-opacity disabled:opacity-60 ${coreGradient}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-full bg-gradient-to-b from-white/30 to-transparent"
        />
        {phase === "thinking" ? (
          <Sparkles className="relative h-8 w-8 animate-spin" />
        ) : phase === "speaking" ? (
          <AudioLines className="relative h-8 w-8 animate-pulse" />
        ) : phase === "live" ? (
          <Bot className="relative h-8 w-8" />
        ) : (
          <Mic className="relative h-8 w-8" />
        )}
        <span className="relative mt-1 text-[10px] font-bold uppercase tracking-wider">
          {phase === "listening"
            ? "Done"
            : phase === "thinking"
            ? "Thinking"
            : phase === "speaking"
            ? "Speaking"
            : phase === "live"
            ? "Live"
            : "Talk"}
        </span>
      </motion.button>
    </div>
  );
}
