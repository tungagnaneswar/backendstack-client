"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Square, 
  BrainCircuit, 
  Award, 
  BarChart3, 
  ChevronRight, 
  Settings2,
  Zap,
  Bot,
  Smile,
  SlidersHorizontal,
  Check
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";

interface QuestionItem {
  id: string;
  category: string;
  question: string;
  expectedKeyPoints: string[];
  suggestedAnswer: string;
}

const PRESET_QUESTIONS: QuestionItem[] = [
  {
    id: "q-1",
    category: "Java Core & Concurrency",
    question: "Can you explain the difference between optimistic and pessimistic locking, and when would you prefer one over the other?",
    expectedKeyPoints: [
      "Pessimistic locking locks records upfront to prevent concurrent modifications.",
      "Optimistic locking allows concurrent reads and checks version numbers before commit.",
      "Optimistic locking is ideal for read-heavy systems with low contention.",
      "Pessimistic locking prevents costly conflict rollbacks in high-contention write scenarios."
    ],
    suggestedAnswer: "Pessimistic locking assumes conflicts are frequent and acquires a lock upfront, preventing other transactions from accessing the resource. In contrast, optimistic locking assumes conflicts are rare; it allows concurrent reads and only verifies a version number or timestamp at commit time. Optimistic locking is preferred in read-heavy applications with low collision rates, whereas pessimistic locking is better when write conflicts are severe."
  },
  {
    id: "q-2",
    category: "System Design & Architecture",
    question: "How would you design a caching strategy for a high-traffic microservices application to prevent cache stampedes?",
    expectedKeyPoints: [
      "Use distributed caching like Redis with a multi-tier local in-memory cache.",
      "Implement probabilistic early expiration (XFetch) or mutex locks for cache misses.",
      "Use pre-warming and randomized TTL jitter to prevent simultaneous expiry."
    ],
    suggestedAnswer: "To prevent cache stampedes in microservices, I use a layered strategy: first, introduce jitter into TTLs so keys don't expire simultaneously. Second, implement a distributed mutex (like Redlock) so only one worker recalculates the cache while others wait or serve slightly stale data. Third, utilize probabilistic early recomputation to refresh hot keys asynchronously before they formally expire."
  },
  {
    id: "q-3",
    category: "Data Structures & Algorithms",
    question: "Walk me through how a HashMap handles collisions internally in Java 8 and beyond.",
    expectedKeyPoints: [
      "Computes hash code and uses bucket array indexing via bitwise AND.",
      "Collisions initially use a singly linked list in the bucket.",
      "Treeifies into a Red-Black Tree once bucket length exceeds TREEIFY_THRESHOLD (8) and table size >= 64.",
      "Improves worst-case lookup from O(n) to O(log n)."
    ],
    suggestedAnswer: "In Java 8+, HashMap calculates hash(key) to find the bucket index. When collisions occur, entries are chained in a linked list. However, if any bucket exceeds 8 entries and the total capacity is at least 64, that bucket is converted from a linked list into a balanced Red-Black tree. This reduces worst-case search complexity from O(n) to O(log n)."
  }
];

function pickBestFriendlyVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  if (!voices || voices.length === 0) return undefined;

  const enVoices = voices.filter((v) => v.lang.startsWith("en"));
  const pool = enVoices.length > 0 ? enVoices : voices;

  // 1. Edge/Windows Natural friendly voices (Jenny, Aria, Sonia, Libby, Clara)
  const naturalFemale = pool.find(
    (v) => /natural|neural/i.test(v.name) && /jenny|aria|sonia|libby|michelle|clara|emma|ava/i.test(v.name)
  );
  if (naturalFemale) return naturalFemale;

  // 2. Any Natural / Neural voice
  const anyNatural = pool.find((v) => /natural|neural/i.test(v.name));
  if (anyNatural) return anyNatural;

  // 3. Google friendly voices (Google US English / UK Female)
  const googleFriendly = pool.find(
    (v) => /google/i.test(v.name) && /female|us english|uk english/i.test(v.name)
  );
  if (googleFriendly) return googleFriendly;

  // 4. Common warm desktop voices (Zira, Samantha, Victoria, Karen)
  const friendlyDesktop = pool.find((v) => /zira|samantha|victoria|karen|susan|catherine/i.test(v.name));
  if (friendlyDesktop) return friendlyDesktop;

  // 5. Any female voice
  const anyFemale = pool.find((v) => /female/i.test(v.name));
  if (anyFemale) return anyFemale;

  return pool[0];
}

export function VoiceInterviewPrep() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isFeedbackSpeaking, setIsFeedbackSpeaking] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Friendly Voice State
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");
  const [friendlyTone, setFriendlyTone] = useState(true);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);

  const [feedback, setFeedback] = useState<{
    overallScore: number;
    clarity: number;
    accuracy: number;
    confidence: number;
    fillerCount: number;
    strengths: string[];
    improvements: string[];
  } | null>(null);

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const currentQ = PRESET_QUESTIONS[currentQuestionIndex];

  // Load and select friendliest voice on mount
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      if (!allVoices || allVoices.length === 0) return;

      const enVoices = allVoices.filter((v) => v.lang.startsWith("en"));
      const voiceList = enVoices.length > 0 ? enVoices : allVoices;
      setAvailableVoices(voiceList);

      const best = pickBestFriendlyVoice(voiceList);
      if (best) {
        setSelectedVoiceName(best.name);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Close voice settings dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowVoiceSettings(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Timer effect for recording
  useEffect(() => {
    if (isRecording) {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  // Speech Recognition setup (Web Speech API)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onresult = (event: any) => {
          let fullText = "";
          for (let i = 0; i < event.results.length; i++) {
            fullText += event.results[i][0].transcript + " ";
          }
          setTranscript(fullText.trim());
        };

        recognition.onerror = (e: any) => {
          console.warn("Speech recognition notice:", e.error);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // ignore
        }
      }
      setIsRecording(false);
    } else {
      setFeedback(null);
      if (!transcript) setTranscript("");
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsRecording(true);
        } catch (e) {
          setIsRecording(true);
        }
      } else {
        setIsRecording(true);
      }
    }
  };

  // Friendly Text-to-Speech Engine
  const speakQuestion = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (isAiSpeaking || isFeedbackSpeaking) {
        window.speechSynthesis.cancel();
        setIsAiSpeaking(false);
        setIsFeedbackSpeaking(false);
        return;
      }

      window.speechSynthesis.cancel();

      // Conversational friendly intro
      const spokenText = friendlyTone
        ? `Hi there! I'm Myth AI. Let's practice this question: ${text}. Take your time, and speak whenever you're ready!`
        : text;

      const utterance = new SpeechSynthesisUtterance(spokenText);

      // Acoustic settings for a warm, engaging, friendly delivery
      utterance.pitch = 1.08; // Brighter and warmer pitch
      utterance.rate = 0.96;  // Gentle, friendly, conversational pace

      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find((v) => v.name === selectedVoiceName) || pickBestFriendlyVoice(voices);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => setIsAiSpeaking(true);
      utterance.onend = () => setIsAiSpeaking(false);
      utterance.onerror = () => setIsAiSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  // Friendly spoken feedback from Myth AI
  const speakFeedback = () => {
    if (!feedback || typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (isFeedbackSpeaking) {
      window.speechSynthesis.cancel();
      setIsFeedbackSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    setIsAiSpeaking(false);

    const spokenDebrief = `Great job! Myth AI evaluated your response with an overall score of ${feedback.overallScore} out of 100. ${feedback.strengths[0]} For extra polish: ${feedback.improvements[0]} You're making awesome progress, keep it up!`;

    const utterance = new SpeechSynthesisUtterance(spokenDebrief);
    utterance.pitch = 1.08;
    utterance.rate = 0.96;

    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.name === selectedVoiceName) || pickBestFriendlyVoice(voices);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => setIsFeedbackSpeaking(true);
    utterance.onend = () => setIsFeedbackSpeaking(false);
    utterance.onerror = () => setIsFeedbackSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Stop TTS when navigating away or changing question
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentQuestionIndex]);

  // AI Evaluation Simulation
  const handleAnalyzeAnswer = () => {
    if (!transcript.trim()) return;
    setIsAnalyzing(true);
    if (isRecording) toggleRecording();

    setTimeout(() => {
      const lower = transcript.toLowerCase();
      let matchedPoints = 0;
      currentQ.expectedKeyPoints.forEach((point) => {
        const words = point.toLowerCase().split(" ").slice(0, 3);
        if (words.some((w) => lower.includes(w))) matchedPoints++;
      });

      const accuracyScore = Math.min(95, Math.max(72, 70 + matchedPoints * 8));
      const clarityScore = transcript.length > 80 ? 90 : 75;
      const confidenceScore = recordingSeconds > 15 ? 88 : 78;
      const fillerMatches = (transcript.match(/\b(um|uh|like|basically|actually)\b/gi) || []).length;

      const overall = Math.round((accuracyScore + clarityScore + confidenceScore) / 3);

      setFeedback({
        overallScore: overall,
        accuracy: accuracyScore,
        clarity: clarityScore,
        confidence: confidenceScore,
        fillerCount: fillerMatches,
        strengths: [
          "Articulate voice delivery with steady, confident pacing.",
          "Demonstrated concrete understanding of real-world trade-offs.",
          matchedPoints > 1 ? "Covered core architectural nuances accurately." : "Structured the response in a logical, coherent sequence."
        ],
        improvements: [
          fillerMatches > 1 ? `Minimized filler words (${fillerMatches} detected). Try pausing instead.` : "Incorporate quantitative benchmarks or production war stories.",
          "Conclude with a succinct one-sentence takeaway for greater punch."
        ]
      });
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleUseSample = () => {
    setTranscript(currentQ.suggestedAnswer);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="w-3.5 h-3.5" /> Powered by Myth AI
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Friendly Voice Coach
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
              Voice AI <span className="text-primary">Interview Prep</span>
            </h1>
            <p className="text-muted-foreground font-medium mt-1">
              Speak your technical answers aloud. Myth AI listens, transcribes, and provides friendly, constructive coaching on your accuracy, clarity, and pacing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/interview-prep"
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-border text-foreground hover:bg-muted transition-colors flex items-center gap-2"
            >
              Browse Question Bank
            </Link>
          </div>
        </div>

        {/* Question Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {PRESET_QUESTIONS.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => {
                setCurrentQuestionIndex(idx);
                setTranscript("");
                setFeedback(null);
                setIsRecording(false);
                if (typeof window !== "undefined" && "speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                  setIsAiSpeaking(false);
                  setIsFeedbackSpeaking(false);
                }
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                currentQuestionIndex === idx
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              <span>Round {idx + 1}:</span>
              <span>{q.category}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Voice Interaction Arena (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Myth AI Interviewer Prompt Card */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm relative z-30 text-card-foreground">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-md shadow-primary/25 relative">
                    <Bot className="w-6 h-6" />
                    {isAiSpeaking && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-foreground">Myth AI Technical Interviewer</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                        {currentQ.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-muted-foreground">
                        {isAiSpeaking ? "Speaking warmly..." : "Waiting for your verbal response"}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <Smile className="w-3 h-3" /> Warm tone
                      </span>
                    </div>
                  </div>
                </div>

                {/* Voice Action & Settings Controls */}
                <div className="flex items-center gap-2 relative" ref={settingsRef}>
                  
                  {/* Voice Settings Popover Trigger */}
                  <button
                    onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      showVoiceSettings
                        ? "bg-primary/15 border-primary text-primary shadow-xs"
                        : "border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                    title="Customize Myth AI's voice persona"
                  >
                    <Settings2 className="w-4 h-4" />
                  </button>

                  {/* Play / Mute Question Audio */}
                  <button
                    onClick={() => speakQuestion(currentQ.question)}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                      isAiSpeaking 
                        ? "bg-primary text-primary-foreground border-primary shadow-sm animate-pulse" 
                        : "bg-muted/50 border-border text-foreground hover:text-primary hover:bg-muted"
                    }`}
                    title={isAiSpeaking ? "Mute question audio" : "Listen to Myth AI ask the question"}
                  >
                    {isAiSpeaking ? (
                      <>
                        <VolumeX className="w-4 h-4" /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-primary" /> Hear Myth AI
                      </>
                    )}
                  </button>

                  {/* Voice Settings Dropdown Popover */}
                  <AnimatePresence>
                    {showVoiceSettings && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        className="absolute right-0 top-full mt-2 w-84 max-w-[calc(100vw-2.5rem)] bg-card text-card-foreground rounded-2xl border border-border shadow-2xl shadow-primary/10 p-4.5 z-50 text-left"
                      >
                        <div className="flex items-center justify-between pb-3 border-b border-border mb-3.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                            <SlidersHorizontal className="w-3.5 h-3.5 text-primary" /> Myth AI Voice Persona
                          </span>
                          <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold">
                            Natural
                          </span>
                        </div>

                        {/* Tone Selector */}
                        <div className="mb-4">
                          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                            Conversational Tone
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => setFriendlyTone(true)}
                              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                                friendlyTone
                                  ? "bg-primary/15 text-primary border-primary shadow-2xs"
                                  : "bg-muted/30 border-border text-muted-foreground hover:bg-muted"
                              }`}
                            >
                              <Smile className="w-3.5 h-3.5" /> Friendly & Warm
                            </button>
                            <button
                              onClick={() => setFriendlyTone(false)}
                              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                                !friendlyTone
                                  ? "bg-primary/15 text-primary border-primary shadow-2xs"
                                  : "bg-muted/30 border-border text-muted-foreground hover:bg-muted"
                              }`}
                            >
                              Direct Question
                            </button>
                          </div>
                        </div>

                        {/* Available Voice Dropdown */}
                        {availableVoices.length > 0 && (
                          <div className="mb-3.5">
                            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                              Voice Engine
                            </label>
                            <select
                              value={selectedVoiceName}
                              onChange={(e) => setSelectedVoiceName(e.target.value)}
                              className="w-full bg-background border border-border rounded-xl px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary truncate cursor-pointer shadow-2xs"
                            >
                              {availableVoices.map((v) => {
                                const isNatural = /natural|neural|google|jenny|aria|zira/i.test(v.name);
                                return (
                                  <option key={v.name} value={v.name}>
                                    {v.name} {isNatural ? "⭐ (Friendly)" : ""}
                                  </option>
                                );
                              })}
                            </select>
                          </div>
                        )}

                        <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>Myth AI automatically selects your browser's most natural, warm human voice for an encouraging interview environment.</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>

              {/* Question Text */}
              <div className="bg-muted/40 rounded-xl p-4 border border-border/80">
                <p className="text-lg font-bold text-foreground leading-relaxed">
                  "{currentQ.question}"
                </p>
              </div>

              {/* Expected Key Points preview */}
              <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2 items-center text-xs text-muted-foreground">
                <span className="font-bold text-foreground flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" /> Focus Topics:
                </span>
                {currentQ.expectedKeyPoints.map((pt, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-background border border-border font-medium">
                    {pt.split(" ").slice(0, 4).join(" ")}...
                  </span>
                ))}
              </div>
            </div>

            {/* Candidate Voice Stage */}
            <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-sm text-card-foreground text-center relative overflow-hidden">
              
              {/* Audio Wave Visualizer Simulation */}
              <div className="h-16 flex items-center justify-center gap-1.5 mb-6">
                {[40, 65, 30, 85, 95, 60, 45, 90, 75, 55, 35, 80, 50, 70, 40].map((h, i) => (
                  <motion.div
                    key={i}
                    className={`w-1.5 rounded-full transition-colors ${
                      isRecording ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                    animate={{
                      height: isRecording 
                        ? [`${h * 0.3}px`, `${h * 0.75}px`, `${h * 0.3}px`] 
                        : "8px"
                    }}
                    transition={{
                      repeat: isRecording ? Infinity : 0,
                      duration: 0.8 + (i % 3) * 0.2,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>

              {/* Central Mic Button */}
              <div className="relative inline-flex items-center justify-center mb-4">
                {isRecording && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                )}
                
                <button
                  onClick={toggleRecording}
                  className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all shadow-xl ${
                    isRecording
                      ? "bg-rose-500 text-white shadow-rose-500/30 ring-4 ring-rose-500/30 scale-105"
                      : "bg-primary text-primary-foreground shadow-primary/30 hover:scale-105 hover:bg-primary/90"
                  }`}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-8 h-8 fill-current" />
                      <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Stop</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-8 h-8" />
                      <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Speak</span>
                    </>
                  )}
                </button>
              </div>

              {/* Recording Status & Timer */}
              <div className="mb-6">
                {isRecording ? (
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                    <span className="text-sm font-bold text-rose-500 uppercase tracking-wider">
                      Recording: {formatTime(recordingSeconds)}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground font-medium">
                    Click the microphone to start speaking your answer. Click again to pause.
                  </p>
                )}
              </div>

              {/* Live Transcript Area */}
              <div className="text-left bg-muted/30 border border-border rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Speech Transcript
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleUseSample}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Use Ideal Sample Answer
                    </button>
                    {transcript && (
                      <button
                        onClick={() => setTranscript("")}
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <textarea
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Your spoken words will appear here in real time, or you can paste your notes..."
                  rows={4}
                  className="w-full bg-transparent border-none text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Submit & Action Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-3">
                <Button
                  onClick={handleAnalyzeAnswer}
                  disabled={!transcript.trim() || isAnalyzing}
                  className="h-11 px-6 rounded-xl font-bold flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
                >
                  {isAnalyzing ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" /> Evaluating with Myth AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Grade My Response
                    </>
                  )}
                </Button>
              </div>

            </div>

            {/* AI Feedback Report if evaluated */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="bg-card rounded-2xl border border-primary/30 p-6 shadow-lg shadow-primary/5 text-card-foreground space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-border gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground text-lg">Myth AI Performance Assessment</h4>
                        <p className="text-xs text-muted-foreground">Generated by Myth AI Evaluation Engine</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Hear Feedback Spoken Aloud */}
                      <button
                        onClick={speakFeedback}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isFeedbackSpeaking
                            ? "bg-primary text-primary-foreground border-primary animate-pulse"
                            : "bg-muted/50 border-border text-foreground hover:bg-muted"
                        }`}
                        title="Listen to Myth AI speak this feedback"
                      >
                        {isFeedbackSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-primary" />}
                        {isFeedbackSpeaking ? "Stop Feedback" : "Hear Feedback"}
                      </button>

                      <div className="text-right">
                        <div className="text-3xl font-black text-primary leading-none">{feedback.overallScore}/100</div>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          {feedback.overallScore >= 85 ? "Strong Hire Recommendation" : "Pass · Needs Minor Polish"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3 Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-muted/40 border border-border">
                      <span className="text-xs text-muted-foreground font-semibold">Technical Accuracy</span>
                      <div className="text-2xl font-black text-foreground mt-1">{feedback.accuracy}%</div>
                      <div className="w-full bg-border rounded-full h-1.5 mt-2">
                        <div className="bg-primary h-1.5 rounded-full" style={{ width: `${feedback.accuracy}%` }} />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-muted/40 border border-border">
                      <span className="text-xs text-muted-foreground font-semibold">Verbal Clarity</span>
                      <div className="text-2xl font-black text-foreground mt-1">{feedback.clarity}%</div>
                      <div className="w-full bg-border rounded-full h-1.5 mt-2">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${feedback.clarity}%` }} />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-muted/40 border border-border">
                      <span className="text-xs text-muted-foreground font-semibold">Confidence & Pace</span>
                      <div className="text-2xl font-black text-foreground mt-1">{feedback.confidence}%</div>
                      <div className="w-full bg-border rounded-full h-1.5 mt-2">
                        <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${feedback.confidence}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Key Strengths & Polish Areas */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                      <h5 className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mb-2.5">
                        <CheckCircle2 className="w-4 h-4" /> Strong Highlights
                      </h5>
                      <ul className="space-y-1.5 text-xs text-muted-foreground font-medium">
                        {feedback.strengths.map((str, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-emerald-500 font-bold">•</span> {str}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <h5 className="font-bold text-sm text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-2.5">
                        <AlertCircle className="w-4 h-4" /> Recommended Polish
                      </h5>
                      <ul className="space-y-1.5 text-xs text-muted-foreground font-medium">
                        {feedback.improvements.map((imp, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-amber-500 font-bold">•</span> {imp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Column: Tips & Next Actions (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Practice Tips */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm text-card-foreground">
              <h3 className="font-bold text-foreground text-base mb-4 flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-primary" /> Myth AI Practice Tips
              </h3>
              <ul className="space-y-3 text-xs text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">1</span>
                  <span><strong>Use the STAR method:</strong> Situation, Task, Action, and Result for complex scenario explanations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">2</span>
                  <span><strong>Pause instead of saying filler words:</strong> Brief silences convey confidence and composure under pressure.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0">3</span>
                  <span><strong>Target 120-140 WPM:</strong> Speaking at a measured pace helps remote interviewers digest your technical points.</span>
                </li>
              </ul>
            </div>

            {/* Target Roles Card */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm text-card-foreground">
              <h3 className="font-bold text-foreground text-base mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" /> Upcoming Live AI Tracks
              </h3>
              <div className="space-y-2.5">
                {[
                  { title: "Java Backend Engineer", level: "0-3 Yrs", count: "30 Questions" },
                  { title: "Distributed System Design", level: "3-6 Yrs", count: "25 Questions" },
                  { title: "Algorithms & Live Logic", level: "All Levels", count: "40 Questions" }
                ].map((track, i) => (
                  <div key={i} className="p-3 rounded-xl bg-muted/40 border border-border flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-foreground">{track.title}</div>
                      <div className="text-muted-foreground text-[11px]">{track.level} · {track.count}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-bold text-[10px]">
                      Ready
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link back to Dashboard */}
            <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-6 text-center">
              <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
              <h4 className="font-bold text-foreground text-sm">Need written practice?</h4>
              <p className="text-xs text-muted-foreground mt-1 mb-4">
                Explore our full technical question bank with deep-dive code examples.
              </p>
              <Link
                href="/interview-prep"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
              >
                Go to Question Bank <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
