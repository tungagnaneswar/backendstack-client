"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot, Code2, Mic, ShieldCheck, Square, Terminal, Volume2 } from "lucide-react";
import { JavaExamples } from "./hero";
import { ScrollReveal } from "./motion-primitives";
import {
  isSpeechSynthesisSupported,
  speakWithPersonality,
  stopBrowserSpeech,
} from "@/features/interview-prep/services/voiceSpeechEngine";
import type { InterviewerPersonality } from "@/features/interview-prep/services/voiceInterviewService";

type PlaygroundMode = "code" | "voice";

interface DemoPersonality {
  id: string;
  label: string;
  badge: string;
  sampleGreeting: string;
  followUpLine: string;
  speed: number;
  pitch: number;
  webSpeechHint: string;
}

const DEMO_PERSONALITIES: DemoPersonality[] = [
  {
    id: "friendly_conversational",
    label: "Friendly & Conversational",
    badge: "Default · Breeze",
    sampleGreeting:
      "Hey there! Glad we get to practice together. Walk me through how ConcurrentHashMap handles concurrent writes when you're ready.",
    followUpLine:
      "Nice, I liked your point on per-bin locking! Quick curiosity — what happens compared to Collections.synchronizedMap under contention?",
    speed: 1.01,
    pitch: 1.07,
    webSpeechHint: "young_male_natural",
  },
  {
    id: "strict_technical",
    label: "Strict Technical",
    badge: "Staff Bar",
    sampleGreeting:
      "Let's begin immediately. Explain ConcurrentHashMap's bucket locking, volatile reads, and resizing behavior under high concurrency.",
    followUpLine:
      "Correct on CAS. Now go deeper: why synchronize only the head node of non-empty bins instead of keeping Java 7 Segment locks?",
    speed: 1.04,
    pitch: 0.95,
    webSpeechHint: "direct_male",
  },
];

function toMockPersonality(demo: DemoPersonality): InterviewerPersonality {
  return {
    id: demo.id,
    name: demo.label,
    tagline: demo.badge,
    description: "",
    characteristics: [],
    communicationStyle: "",
    voiceCharacteristics: {
      toneDescription: "",
      previewSampleText: demo.sampleGreeting,
      defaultVoiceProvider: "openai",
      providerVoices: { openai: "verse", web_speech: demo.webSpeechHint },
      preferredOpenAiVoice: "verse",
      pitch: demo.pitch,
      speakingSpeed: demo.speed,
      speakingSpeedLabel: `${demo.speed}x`,
    },
    speakingSpeed: demo.speed,
    speakingSpeedLabel: `${demo.speed}x`,
    formalityLevel: "",
    emotionalExpressiveness: "",
    humourLevel: "",
    conversationBehaviour: [],
    interviewBehaviour: [],
    openingGreetingTemplate: "",
    debriefIntroPrefix: "",
    isDefault: demo.id === "friendly_conversational",
  };
}

const MODE_TABS: Array<{ id: PlaygroundMode; label: string; Icon: typeof Code2 }> = [
  { id: "code", label: "Code & SQL Lab", Icon: Code2 },
  { id: "voice", label: "Voice Interviewer", Icon: Mic },
];

export function HomePlayground() {
  const [mode, setMode] = useState<PlaygroundMode>("code");
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("friendly_conversational");
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  const synthSupported = useSyncExternalStore(
    () => () => {},
    () => isSpeechSynthesisSupported(),
    () => false
  );

  const activeDemo =
    DEMO_PERSONALITIES.find((p) => p.id === selectedPersonaId) ?? DEMO_PERSONALITIES[0];

  const handleToggleMode = (next: PlaygroundMode) => {
    stopBrowserSpeech();
    setIsPlayingPreview(false);
    setMode(next);
  };

  const handlePreviewVoice = () => {
    if (isPlayingPreview) {
      stopBrowserSpeech();
      setIsPlayingPreview(false);
      return;
    }
    speakWithPersonality(activeDemo.sampleGreeting, toMockPersonality(activeDemo), {
      onStart: () => setIsPlayingPreview(true),
      onEnd: () => setIsPlayingPreview(false),
    });
  };

  return (
    <section
      id="playground"
      className="relative overflow-hidden border-t bg-card/45 py-16 lg:py-22"
      aria-labelledby="interactive-preview"
    >
      {/* Subtle architectural ambient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-96 rounded-full bg-primary/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & Animated Segmented Switcher */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex rounded-xl border border-border bg-background/90 p-1 shadow-2xs">
              {MODE_TABS.map(({ id, label, Icon }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleToggleMode(id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-playground-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-primary shadow-xs"
                      />
                    )}
                    <Icon className="relative h-3.5 w-3.5" aria-hidden />
                    <span className="relative">{label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {mode === "code" ? (
                <motion.div
                  key="code-copy"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4"
                >
                  <h2 id="interactive-preview" className="text-3xl font-bold tracking-tight sm:text-[2rem]">
                    Write real Java and SQL right in the browser
                  </h2>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    No Docker, SDK downloads, or database setup required. Inspect modern Java 21 patterns and test queries against live browser suites.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link href="/practice/java" className="learning-action text-sm">
                      Open Java workbench <ArrowRight size={16} aria-hidden />
                    </Link>
                    <Link
                      href="/practice/sql"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-background px-4 text-sm font-semibold hover:bg-muted transition-colors"
                    >
                      <Terminal className="h-4 w-4 text-primary" aria-hidden />
                      Try SQL lab
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="voice-copy"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-4"
                >
                  <h2 id="interactive-preview" className="text-3xl font-bold tracking-tight sm:text-[2rem]">
                    Rehearse interviews aloud with real personas
                  </h2>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">
                    Switch between a warm Breeze peer tone or a direct Staff Engineer bar. Personalities shape conversation flow while technical scoring stays unbiased.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {DEMO_PERSONALITIES.map((p) => {
                      const active = selectedPersonaId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            stopBrowserSpeech();
                            setIsPlayingPreview(false);
                            setSelectedPersonaId(p.id);
                          }}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? "border-primary bg-primary/10 text-primary shadow-2xs"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link href="/interview-prep/voice" className="learning-action text-sm">
                      Open Voice Studio <ArrowRight size={16} aria-hidden />
                    </Link>
                    {synthSupported && (
                      <button
                        type="button"
                        onClick={handlePreviewVoice}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-background px-4 text-sm font-semibold hover:bg-muted transition-colors cursor-pointer"
                      >
                        {isPlayingPreview ? (
                          <>
                            <Square className="h-3.5 w-3.5 fill-current text-primary" />
                            Stop preview
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4 text-primary" />
                            Hear voice
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Animated Preview Surface */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {mode === "code" ? (
                <motion.div
                  key="code-surface"
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.28 }}
                >
                  <JavaExamples />
                </motion.div>
              ) : (
                <motion.div
                  key={`voice-surface-${activeDemo.id}`}
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-[0_18px_50px_-24px_rgba(8,32,42,0.28)] space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-sky-500 text-white shadow-xs">
                        <Bot className="h-4 w-4" aria-hidden />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-foreground">{activeDemo.label}</p>
                          {isPlayingPreview && (
                            <span className="inline-flex items-center gap-0.5 h-3" aria-hidden="true">
                              {[10, 14, 8, 12].map((h, idx) => (
                                <motion.span
                                  key={idx}
                                  className="w-0.5 rounded-full bg-primary"
                                  animate={{ height: ["4px", `${h}px`, "5px"] }}
                                  transition={{
                                    duration: 0.55,
                                    repeat: Infinity,
                                    delay: idx * 0.12,
                                  }}
                                />
                              ))}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground">{activeDemo.badge} · Java Concurrency</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="h-3 w-3" aria-hidden />
                      Objective Rubric Grading
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28 }}
                      className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-muted/45 px-4 py-2.5 text-foreground leading-relaxed"
                    >
                      {activeDemo.sampleGreeting}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.08 }}
                      className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-primary-foreground leading-relaxed"
                    >
                      For empty buckets it uses lock-free CAS, and on hash collisions it synchronizes only the bin head node instead of locking the whole map.
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.16 }}
                      className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-muted/45 px-4 py-2.5 text-foreground leading-relaxed"
                    >
                      {activeDemo.followUpLine}
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-border text-xs">
                    {[
                      { label: "Accuracy", pct: 92, bar: "bg-primary" },
                      { label: "Depth", pct: 86, bar: "bg-violet-500" },
                      { label: "Clarity", pct: 90, bar: "bg-emerald-500" },
                      { label: "Confidence", pct: 88, bar: "bg-sky-500" },
                    ].map((m, i) => (
                      <div key={m.label} className="rounded-xl bg-muted/40 border border-border/80 px-3 py-2">
                        <div className="flex items-center justify-between text-[10px] font-semibold text-muted-foreground">
                          <span>{m.label}</span>
                          <span className="text-foreground font-bold">{m.pct}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-border overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${m.pct}%` }}
                            transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                            className={`${m.bar} h-full rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
