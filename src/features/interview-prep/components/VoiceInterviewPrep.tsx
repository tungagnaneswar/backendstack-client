"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Award,
  Bot,
  CheckCircle2,
  Gauge,
  Lock,
  MessageSquare,
  PhoneOff,
  Play,
  RotateCcw,
  Send,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import brand from "@/shared/components/layout/brand.module.css";
import css from "./studio.module.css";
import { useAuth } from "@/shared/context/AuthContext";
import { startingQuestionIndex } from "@/features/onboarding/types";
import { onboardingService } from "@/features/onboarding/services/onboardingService";
import { Button } from "@/shared/ui/button";
import { RoundReview } from "./RoundReview";
import type { VoicePrompt } from "@/shared/api/catalog";
import { PersonalitySelector } from "./PersonalitySelector";
import { LiveTurns, candidateAnswer } from "../services/turns";
import { SavedAnswers } from "./SavedAnswers";
import { OrbPhase, VoiceOrb } from "./VoiceOrb";
import {
  FALLBACK_PERSONALITIES,
  InterviewerPersonality,
  VoiceEvaluationResult,
  VoiceSessionState,
  VoiceStatus,
  VoiceTurn,
  voiceInterviewService,
} from "../services/voiceInterviewService";
import {
  isSpeechSynthesisSupported,
  pickVoiceForPersonality,
  previewPersonalityVoice,
  speakWithPersonality,
  stopBrowserSpeech,
} from "../services/voiceSpeechEngine";

type SpeechRecognitionErrorEvt = { error: string };
type SpeechRecognitionResultEvt = {
  resultIndex: number;
  results: SpeechRecognitionResultList;
};
type BrowserSpeechRecognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionResultEvt) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvt) => void) | null;
  onend: (() => void) | null;
};

const OPENAI_VOICE_LABELS: Record<string, string> = {
  verse: "Verse · Conversational",
  echo: "echo — Warm Mentor (Calm & Clear)",
  ash: "ash — Direct Staff Engineer (Crisp)",
  cedar: "cedar — Balanced Professional",
  ballad: "ballad — Expressive Storyteller",
  coral: "coral — Warm Natural",
  marin: "marin — Calm Neutral",
  alloy: "alloy — Classic Balanced",
  sage: "sage — Soft Gentle",
  shimmer: "shimmer — Bright Light",
};

function buildLocalOpening(personality: InterviewerPersonality, category: string, question: string): string {
  const tpl = personality.openingGreetingTemplate || "{category}: {question}";
  return tpl.replace("{category}", category).replace("{question}", question);
}

export function VoiceInterviewPrep({ questions }: { questions: VoicePrompt[] }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQ = questions[currentQuestionIndex];
  const [adaptive, setAdaptive] = useState(true);
  const [reason, setReason] = useState("");

  // Backend capabilities + extensible InterviewerPersonality catalog
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus | null>(null);
  const [personalities, setPersonalities] = useState<InterviewerPersonality[]>(FALLBACK_PERSONALITIES);
  const [selectedPersonalityId, setSelectedPersonalityId] = useState<string>("friendly_conversational");
  const [previewingId, setPreviewingId] = useState<string | null>(null);

  // Active locked session (null in Pre-Start stage; locked once interview starts)
  const [activeSession, setActiveSession] = useState<VoiceSessionState | null>(null);
  const [isStartingSession, setIsStartingSession] = useState(false);

  const selectedPersonality = useMemo(
    () =>
      personalities.find((p) => p.id === selectedPersonalityId) ??
      personalities.find((p) => p.isDefault) ??
      personalities[0],
    [personalities, selectedPersonalityId]
  );

  // Active session ALWAYS enforces the locked personality so it remains consistent throughout the interview
  const activePersonality = activeSession ? activeSession.personality : selectedPersonality;

  // Voice & Coach Options
  const [engineMode, setEngineMode] = useState<"realtime" | "guided">("guided");
  const [openAiVoiceOverride, setOpenAiVoiceOverride] = useState<string>("");
  const [autoFollowUp, setAutoFollowUp] = useState(true);
  const [handsFreeEndOfTurn, setHandsFreeEndOfTurn] = useState(false);

  // Right-pane active tab in active session
  const [activeTab, setActiveTab] = useState<"chat" | "scorecard">("chat");

  // Conversation & Voice State
  const [conversation, setConversation] = useState<VoiceTurn[]>([]);
  const [draftTranscript, setDraftTranscript] = useState("");
  const [coachingHint, setCoachingHint] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isFeedbackSpeaking, setIsFeedbackSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  // OpenAI Realtime WebRTC Call State
  const [isLiveCall, setIsLiveCall] = useState(false);
  const [isLiveConnecting, setIsLiveConnecting] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [liveAssistantDelta, setLiveAssistantDelta] = useState("");
  const [liveUserDelta, setLiveUserDelta] = useState("");

  // Real Web Audio amplitude & spectrum bars
  const [audioLevel, setAudioLevel] = useState(0);
  const [spectrumBars, setSpectrumBars] = useState<number[]>(() => new Array(16).fill(0.14));

  // Browser SpeechSynthesis voices
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedBrowserVoiceName, setSelectedBrowserVoiceName] = useState("");
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const synthSupported = useSyncExternalStore(
    () => () => {},
    () => isSpeechSynthesisSupported(),
    () => false
  );

  // Evaluation Scorecard
  const [evaluation, setEvaluation] = useState<VoiceEvaluationResult | null>(null);
  const [showReferenceAnswer, setShowReferenceAnswer] = useState(false);

  // Refs
  const userPickedQuestionRef = useRef(false);
  const userPickedPersonalityRef = useRef(false);
  const onboardingPersonalityRef = useRef<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const committedTranscriptRef = useRef("");
  const isRecordingRef = useRef(false);
  const handsFreeRef = useRef(false);
  const round = useRef(0);
  const mixedInput = useRef(false);
  const [waitingForText, setWaitingForText] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const speechId = useRef(0);
  const micPending = useRef(false);
  const lastSpokeAtRef = useRef(0);
  const hasSpokenInTurnRef = useRef(false);

  const speechSupported = useMemo(() => {
    if (typeof window === "undefined") return false;
    const w = window as Window & {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const audioContextRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const analyserRafRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const stopAndProcessRef = useRef<() => void>(() => {});

  useEffect(() => {
    handsFreeRef.current = handsFreeEndOfTurn;
  }, [handsFreeEndOfTurn]);

  const { isAuthenticated } = useAuth();
  const [loadingPreferences, setLoadingPreferences] = useState(isAuthenticated);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const loadingSetup = loadingPreferences || (loadingCatalog && selectedPersonality.id !== selectedPersonalityId);

  useEffect(() => {
    let active = true;
    voiceInterviewService
      .getStatus()
      .then((status) => {
        if (!active) return;
        setVoiceStatus(status);
        if (status.personalities?.length) {
          setPersonalities(status.personalities);
          if (status.defaultPersonalityId && !userPickedPersonalityRef.current && !onboardingPersonalityRef.current) {
            setSelectedPersonalityId(status.defaultPersonalityId);
          }
        }
      })
      .catch(() => {});

    voiceInterviewService
      .getPersonalities()
      .then((catalog) => {
        if (!active || !catalog.personalities?.length) return;
        setPersonalities(catalog.personalities);
        if (catalog.defaultPersonalityId && !userPickedPersonalityRef.current && !onboardingPersonalityRef.current) {
          setSelectedPersonalityId(catalog.defaultPersonalityId);
        }
      })
      .catch(() => {})
      .finally(() => { if (active) setLoadingCatalog(false); });

    if (isAuthenticated) {
      onboardingService
        .getOnboarding()
        .then(async (data) => {
          if (!active || !data.completed) return;
          if (!userPickedQuestionRef.current) {
            const pick = await voiceInterviewService.recommend().catch(() => undefined);
            if (!active) return;
            const index = questions.findIndex(q => q.id === pick?.questionId);
            if (!userPickedQuestionRef.current) {
              setCurrentQuestionIndex(index >= 0 ? index : startingQuestionIndex(data.primaryTrack, questions));
              setReason(index >= 0 ? pick?.reason ?? "" : "");
            }
          }
          if (!data.preferredPersonalityId || userPickedPersonalityRef.current) return;
          onboardingPersonalityRef.current = data.preferredPersonalityId;
          setSelectedPersonalityId(data.preferredPersonalityId);
        })
        .catch(() => {})
        .finally(() => { if (active) setLoadingPreferences(false); });
    }

    return () => {
      active = false;
    };
  }, [isAuthenticated, questions]);

  useEffect(() => {
    if (!isSpeechSynthesisSupported()) return;
    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      if (!all.length) return;
      const en = all.filter((v) => v.lang.startsWith("en"));
      setAvailableVoices(en.length ? en : all);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowVoiceSettings(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [conversation, liveAssistantDelta, liveUserDelta, draftTranscript]);

  useEffect(() => {
    if (!isRecording && !isLiveCall) return;
    const id = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecording, isLiveCall]);

  const stopAudioMeter = useCallback(() => {
    if (analyserRafRef.current !== null) {
      cancelAnimationFrame(analyserRafRef.current);
      analyserRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioContextRef.current) {
      void audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    setAudioLevel(0);
    setSpectrumBars(new Array(16).fill(0.14));
  }, []);

  const startAudioMeter = useCallback((stream: MediaStream, detectSilence: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioContextRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      lastSpokeAtRef.current = performance.now();
      hasSpokenInTurnRef.current = false;

      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        const bars: number[] = [];
        for (let i = 0; i < 16; i++) {
          const val = (data[i] ?? 0) / 255;
          sum += val;
          bars.push(Math.max(0.12, val));
        }
        const avg = Math.min(1, sum / 16);
        setAudioLevel(avg);
        setSpectrumBars(bars);

        if (detectSilence && isRecordingRef.current && handsFreeRef.current) {
          const now = performance.now();
          if (avg > 0.08) {
            hasSpokenInTurnRef.current = true;
            lastSpokeAtRef.current = now;
          } else if (hasSpokenInTurnRef.current && now - lastSpokeAtRef.current > 2100) {
            stopAndProcessRef.current();
            return;
          }
        }
        analyserRafRef.current = requestAnimationFrame(tick);
      };
      analyserRafRef.current = requestAnimationFrame(tick);
    } catch {
      // Safe fallback
    }
  }, []);

  const speakLine = useCallback(
    (text: string, personality: InterviewerPersonality, onDone?: () => void) => {
      const id = ++speechId.current;
      let failed = false;
      speakWithPersonality(text, personality, {
        voiceNameOverride: selectedBrowserVoiceName || undefined,
        onError: () => { failed = true; },
        onStart: () => { if (speechId.current === id) setIsAiSpeaking(true); },
        onEnd: () => {
          if (speechId.current !== id) return;
          setIsAiSpeaking(false);
          if (!failed) onDone?.();
        },
      });
    },
    [selectedBrowserVoiceName]
  );

  const handlePreviewPersonality = useCallback(
    (personality: InterviewerPersonality) => {
      if (previewingId === personality.id) {
        stopBrowserSpeech();
        setPreviewingId(null);
        return;
      }
      userPickedPersonalityRef.current = true;
      setSelectedPersonalityId(personality.id);
      previewPersonalityVoice(personality, {
        voiceNameOverride: selectedBrowserVoiceName || undefined,
        onStart: () => setPreviewingId(personality.id),
        onEnd: () => setPreviewingId((cur) => (cur === personality.id ? null : cur)),
      });
    },
    [previewingId, selectedBrowserVoiceName]
  );

  const stopLiveCall = useCallback(() => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (remoteAudioRef.current) {
      remoteAudioRef.current.srcObject = null;
    }
    stopAudioMeter();
    setIsLiveCall(false);
    setEngineMode("guided");
    setIsAiSpeaking(false);
    setWaitingForText(false);
    setIsLiveConnecting(false);
    setIsMicMuted(false);

    setLiveAssistantDelta("");
    if (liveUserDelta.trim()) {
      setDraftTranscript(liveUserDelta.trim());
      setStatusError("The last line was still transcribing. Check it before grading.");
    } else if (waitingForText) {
      setStatusError("The last line was not transcribed. Add it below before grading.");
    }
    setLiveUserDelta("");
  }, [liveUserDelta, waitingForText, stopAudioMeter]);

  const stopSpeechCapture = useCallback(async (): Promise<string> => {
    isRecordingRef.current = false;
    setIsRecording(false);

    const recognition = recognitionRef.current;
    if (recognition) {
      // stop() can deliver the final result asynchronously, before onend.
      await new Promise<void>(resolve => {
        const timeout = window.setTimeout(resolve, 1500);
        recognition.onend = () => { window.clearTimeout(timeout); resolve(); };
        try { recognition.stop(); } catch { resolve(); }
      });
      recognition.onresult = null;
      recognition.onend = null;
      recognitionRef.current = null;
    }

    let recorderBlob: Blob | null = null;
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== "inactive") {
      recorderBlob = await new Promise<Blob | null>((resolve) => {
        rec.onstop = () => {
          const chunks = recordedChunksRef.current;
          recordedChunksRef.current = [];
          resolve(chunks.length ? new Blob(chunks, { type: rec.mimeType || "audio/webm" }) : null);
        };
        rec.stop();
      });
    }
    mediaRecorderRef.current = null;
    stopAudioMeter();

    if (!speechSupported && recorderBlob && voiceStatus?.realtimeEnabled) {
      try {
        setIsThinking(true);
        const ext = recorderBlob.type.includes("mp4") ? "mp4" : recorderBlob.type.includes("ogg") ? "ogg" : "webm";
        const res = await voiceInterviewService.transcribeAudio(recorderBlob, "answer." + ext);
        if (res.text) {
          const text = [committedTranscriptRef.current, res.text].join(" ").trim();
          committedTranscriptRef.current = text;
          setDraftTranscript(text);
          return text;
        }
      } catch {
        setStatusError("Microphone transcription had a hiccup. Feel free to type or speak again.");
      } finally {
        setIsThinking(false);
      }
    }

    return committedTranscriptRef.current.trim() || draftTranscript.trim();
  }, [draftTranscript, speechSupported, stopAudioMeter, voiceStatus?.realtimeEnabled]);

  const startGuidedRecording = useCallback(async () => {
    if (micPending.current || isRecordingRef.current) return;
    if (!speechSupported && (!voiceStatus?.realtimeEnabled || typeof MediaRecorder === "undefined")) {
      setStatusError("Speech transcription is unavailable here. Type your answer below.");
      return;
    }
    const token = round.current;
    setEvaluation(null);
    micPending.current = true;
    speechId.current++;
    setStatusError(null);
    setActiveTab("chat");
    stopBrowserSpeech();
    setIsAiSpeaking(false);
    setIsFeedbackSpeaking(false);
    setPreviewingId(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (token !== round.current) { stream.getTracks().forEach(t => t.stop()); return; }
      micStreamRef.current = stream;
      isRecordingRef.current = true;
      setIsRecording(true);
      committedTranscriptRef.current = committedTranscriptRef.current.trim();

      startAudioMeter(stream, true);

      const w = window as Window & {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const SpeechCtor = w.SpeechRecognition ?? w.webkitSpeechRecognition;

      if (SpeechCtor) {
        const recognition = new SpeechCtor();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        let sessionFinal = committedTranscriptRef.current;
        recognition.onresult = (event) => {
          let interim = "";
          let finalizedChunk = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) finalizedChunk += res[0].transcript + " ";
            else interim += res[0].transcript + " ";
          }
          if (finalizedChunk) {
            sessionFinal = (sessionFinal + " " + finalizedChunk).trim();
            committedTranscriptRef.current = sessionFinal;
          }
          committedTranscriptRef.current = (sessionFinal + " " + interim).trim();
          setDraftTranscript(committedTranscriptRef.current);
        };
        recognition.onerror = (e) => {
          if (e.error !== "no-speech" && e.error !== "aborted") {
            isRecordingRef.current = false;
            setIsRecording(false);
            stopAudioMeter();
            setStatusError(e.error === "not-allowed" ? "Enable microphone access or type your answer." : "Speech recognition stopped. Check your text or continue by typing.");
          }
        };
        recognition.onend = () => {
          if (isRecordingRef.current) {
            try {
              recognition.start();
            } catch {
              // ignore restart
            }
          }
        };
        recognitionRef.current = recognition;
        recognition.start();
      } else if (typeof MediaRecorder !== "undefined") {
        recordedChunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (evt) => {
          if (evt.data.size > 0) recordedChunksRef.current.push(evt.data);
        };
        mediaRecorderRef.current = recorder;
        recorder.start(250);
      }
    } catch {
      isRecordingRef.current = false;
      setIsRecording(false);
      stopAudioMeter();
      setStatusError("Couldn't open your microphone. Check permissions or type your thoughts directly.");
    } finally {
      micPending.current = false;
    }
  }, [speechSupported, startAudioMeter, stopAudioMeter, voiceStatus?.realtimeEnabled]);

  const activeSessionId = activeSession?.local ? null : activeSession?.sessionId ?? null;

  const submitCandidateTurn = useCallback(
    async (spokenText: string, fromMic = false) => {
      const token = round.current;
      const cleaned = spokenText.trim();
      if (!cleaned) return;
      if (!fromMic) mixedInput.current = true;
      speechId.current++;
      stopBrowserSpeech();
      setIsAiSpeaking(false);
      setEvaluation(null);

      const updatedHistory: VoiceTurn[] = [...conversation, { role: "candidate", text: cleaned }];
      setConversation(updatedHistory);
      setDraftTranscript("");
      committedTranscriptRef.current = "";

      if (!autoFollowUp) return;

      setIsThinking(true);
      setStatusError(null);
      try {
        const res = await voiceInterviewService.requestFollowUp({
          sessionId: activeSessionId,
          question: currentQ.question,
          category: currentQ.category,
          expectedKeyPoints: currentQ.expectedKeyPoints,
          conversation: updatedHistory,
          durationSeconds: recordingSeconds,
          personalityId: activePersonality.id,
        });
        if (token !== round.current) return;
        setConversation((prev) => [...prev, { role: "interviewer", text: res.replyText }]);
        setCoachingHint(res.coachingHint);

        speakLine(res.replyText, activePersonality, () => {
          if (fromMic && token === round.current && res.shouldFollowUp && handsFreeRef.current) {
            void startGuidedRecording();
          }
        });
      } catch {
        if (token === round.current) setStatusError("No follow-up came through. Your answer is still here.");
      } finally {
        setIsThinking(false);
      }
    },
    [
      activePersonality,
      activeSessionId,
      autoFollowUp,
      conversation,
      currentQ,
      recordingSeconds,
      speakLine,
      startGuidedRecording,
    ]
  );

  const handleStopAndSendTurn = useCallback(async () => {
    if (!isRecordingRef.current) return;
    const token = round.current;
    setFinalizing(true);
    const finalText = await stopSpeechCapture().finally(() => setFinalizing(false));
    if (token === round.current && finalText.trim()) {
      await submitCandidateTurn(finalText, true);
    } else if (token === round.current) {
      setStatusError("No speech captured. Try the mic again or type your answer.");
    }
  }, [stopSpeechCapture, submitCandidateTurn]);

  useEffect(() => {
    stopAndProcessRef.current = () => {
      void handleStopAndSendTurn();
    };
  }, [handleStopAndSendTurn]);

  const toggleRecording = () => {
    if (isRecording) {
      void handleStopAndSendTurn();
    } else {
      void startGuidedRecording();
    }
  };

  const connectRealtimeCall = async (session: VoiceSessionState) => {
    const token = round.current;
    const turns = new LiveTurns();
    mixedInput.current = true;
    setStatusError(null);
    setEvaluation(null);
    setActiveTab("chat");
    setIsLiveConnecting(true);
    setRecordingSeconds(0);
    setLiveAssistantDelta("");
    setLiveUserDelta("");

    try {
      const rtc = await voiceInterviewService.createRealtimeSession({
        sessionId: session.sessionId,
        questionId: currentQ.id,
        question: currentQ.question,
        category: currentQ.category,
        expectedKeyPoints: currentQ.expectedKeyPoints,
        voice: openAiVoiceOverride || session.resolvedVoice,
        personalityId: session.personality.id,
      });

      if (token !== round.current) return;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (token !== round.current) { stream.getTracks().forEach(t => t.stop()); return; }
      micStreamRef.current = stream;
      startAudioMeter(stream, false);

      const pc = new RTCPeerConnection();
      pcRef.current = pc;
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      const audioEl = new Audio();
      audioEl.autoplay = true;
      remoteAudioRef.current = audioEl;
      pc.ontrack = (evt) => {
        audioEl.srcObject = evt.streams[0];
      };

      const dc = pc.createDataChannel("oai-events");
      dc.addEventListener("close", () => {
        if (round.current !== token || pcRef.current !== pc) return;
        pcRef.current = null;
        pc.close();
        stopAudioMeter();
        setIsLiveCall(false);
        setIsLiveConnecting(false);
        setIsAiSpeaking(false);
        setEngineMode("guided");
        setWaitingForText(false);
        setLiveUserDelta("");
        setLiveAssistantDelta("");
        setDraftTranscript(turns.pending("candidate"));
        setStatusError("The call disconnected. Check your last answer and continue in guided mode.");
      });
      dc.addEventListener("open", () => {
        dc.send(JSON.stringify({ type: "response.create" }));
      });

      dc.addEventListener("message", (evt) => {
        try {
          const msg = JSON.parse(evt.data) as Record<string, unknown>;
          const type = String(msg.type || "");

          if (pcRef.current !== pc || round.current !== token) return;
          const id = String(msg.item_id ?? "");
          if (type === "output_audio_buffer.started") setIsAiSpeaking(true);
          if (["output_audio_buffer.stopped", "output_audio_buffer.cleared"].includes(type)) setIsAiSpeaking(false);
          if (type === "error") setStatusError("Live audio failed. End the call and review your transcript.");
          if (!id) return;
          if (type === "input_audio_buffer.speech_started") {
            setIsAiSpeaking(false);
            turns.update(id, "candidate", "", false);
          } else if (type === "conversation.item.input_audio_transcription.failed") {
            turns.update(id, "candidate", "", true);
            setStatusError("One answer couldn't be transcribed. Please repeat it.");
          } else if (type.startsWith("conversation.item.input_audio_transcription.")) {
            const done = type.endsWith(".completed");
            turns.update(id, "candidate", String((done ? msg.transcript : msg.delta) ?? ""), done);
          } else if (/^response\.(output_)?audio_transcript\.(done|delta)$/.test(type)) {
            const done = type.endsWith(".done");
            turns.update(id, "interviewer", String((done ? msg.transcript : msg.delta) ?? ""), done);
          } else return;
          setWaitingForText(turns.waiting);
          setLiveUserDelta(turns.pending("candidate"));
          setLiveAssistantDelta(turns.pending("interviewer"));
          if (turns.completed.length) setConversation(turns.completed);
        } catch {
          // Ignore malformed event
        }
      });

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const sdpResponse = await fetch(rtc.callUrl, {
        method: "POST",
        body: offer.sdp,
        headers: {
          Authorization: `Bearer ${rtc.clientSecret}`,
          "Content-Type": "application/sdp",
        },
      });
      if (!sdpResponse.ok) {
        throw new Error("Live WebRTC negotiation failed");
      }
      const answerSdp = await sdpResponse.text();
      await pc.setRemoteDescription({ type: "answer", sdp: answerSdp });

      if (pcRef.current === pc) setIsLiveCall(true);
    } catch (err) {
      if (round.current !== token) return;
      stopLiveCall();
      setStatusError(
        err instanceof Error
          ? `${err.message}. Continue in guided mode.`
          : "Live call unavailable — switched to Voice Coach."
      );
      setEngineMode("guided");
    } finally {
      setIsLiveConnecting(false);
    }
  };

  /**
   * Starts the interview session and locks the candidate's chosen {@link InterviewerPersonality}
   * on the server (plus PostgreSQL when authenticated) before any turns begin.
   */
  const handleStartSession = async () => {
    const token = ++round.current;
    mixedInput.current = false;
    userPickedQuestionRef.current = true;
    userPickedPersonalityRef.current = true;
    stopBrowserSpeech();
    setPreviewingId(null);
    setStatusError(null);
    setEvaluation(null);
    setShowReferenceAnswer(false);
    setRecordingSeconds(0);
    setCoachingHint(null);
    setDraftTranscript("");
    committedTranscriptRef.current = "";
    setActiveTab("chat");

    setIsStartingSession(true);
    try {
      const started = await voiceInterviewService.startSession({
        adaptive,
        questionId: currentQ.id,
        question: currentQ.question,
        category: currentQ.category,
        expectedKeyPoints: currentQ.expectedKeyPoints,
        personalityId: selectedPersonality.id,
        mode: engineMode,
        voiceOverride: openAiVoiceOverride || undefined,
      });
      if (round.current !== token) return;
      setActiveSession(started);
      setConversation([{ role: "interviewer", text: started.openingGreeting }]);

      if (engineMode === "realtime" && voiceStatus?.realtimeEnabled) {
        await connectRealtimeCall(started);
      } else {
        speakLine(started.openingGreeting, started.personality);
      }
    } catch {
      if (round.current !== token) return;
      const fallbackGreeting = buildLocalOpening(selectedPersonality, currentQ.category, currentQ.question);
      const localFallback: VoiceSessionState = {
        sessionId: crypto.randomUUID(),
        local: true,
        personality: selectedPersonality,
        resolvedVoice: openAiVoiceOverride || selectedPersonality.voiceCharacteristics.preferredOpenAiVoice,
        openingGreeting: fallbackGreeting,
        mode: "guided",
        locked: true,
        persisted: false,
        startedAt: new Date().toISOString(),
      };
      setEngineMode("guided");
      setStatusError("Session unavailable. You can rehearse locally, but feedback needs a connection.");
      setActiveSession(localFallback);
      setConversation([{ role: "interviewer", text: fallbackGreeting }]);
      speakLine(fallbackGreeting, selectedPersonality);
    } finally {
      setIsStartingSession(false);
    }
  };

  const resetToPersonalityLobby = useCallback(async () => {
    round.current++;
    speechId.current++;
    if (isLiveCall || pcRef.current) stopLiveCall();
    if (isRecording) await stopSpeechCapture();
    stopBrowserSpeech();
    setIsAiSpeaking(false);
    setIsFeedbackSpeaking(false);
    setPreviewingId(null);
    setIsThinking(false);
    setIsAnalyzing(false);
    setActiveSession(null);
    setConversation([]);
    setDraftTranscript("");
    committedTranscriptRef.current = "";
    setEvaluation(null);
    setActiveTab("chat");
    setCoachingHint(null);
    setStatusError(null);
    setRecordingSeconds(0);
    setShowReferenceAnswer(false);
  }, [isLiveCall, isRecording, stopLiveCall, stopSpeechCapture]);

  const nextRound = async () => {
    const token = round.current;
    const pick = isAuthenticated ? await voiceInterviewService.recommend().catch(() => undefined) : undefined;
    if (round.current !== token) return;
    const index = questions.findIndex(q => q.id === pick?.questionId && q.id !== currentQ.id);
    await resetToPersonalityLobby();
    setCurrentQuestionIndex(index >= 0 ? index : (currentQuestionIndex + 1) % questions.length);
    setReason(index >= 0 ? pick?.reason ?? "" : "");
  };

  const switchQuestion = (idx: number) => {
    setReason("");
    userPickedQuestionRef.current = true;
    void resetToPersonalityLobby().then(() => {
      setCurrentQuestionIndex(idx);
    });
  };

  const toggleLiveMicMute = () => {
    if (!micStreamRef.current) return;
    const nextMuted = !isMicMuted;
    micStreamRef.current.getAudioTracks().forEach((t) => {
      t.enabled = !nextMuted;
    });
    setIsMicMuted(nextMuted);
  };

  const combinedCandidateTranscript = candidateAnswer(conversation, draftTranscript).transcript;

  const handleAnalyzeAnswer = async () => {
    if (isAnalyzing || waitingForText || finalizing || evaluation) return;
    const token = round.current;
    setIsAnalyzing(true);
    setStatusError(null);
    speechId.current++;
    stopBrowserSpeech();
    setIsAiSpeaking(false);
    try {
      if (isLiveCall) stopLiveCall();
      const draft = isRecording ? await stopSpeechCapture() : draftTranscript;
      const { transcript, conversation: turnsForEval } = candidateAnswer(conversation, draft);
      if (token !== round.current) return;
      if (!transcript || (isRecording && !draft)) {
        setStatusError("No answer captured. Try again or type your answer.");
        return;
      }
      const result = await voiceInterviewService.evaluateInterview({
        sessionId: activeSessionId,
        questionId: currentQ.id,
        question: currentQ.question,
        category: currentQ.category,
        expectedKeyPoints: currentQ.expectedKeyPoints,
        suggestedAnswer: currentQ.suggestedAnswer,
        transcript,
        conversation: turnsForEval,
        durationSeconds: mixedInput.current ? 0 : recordingSeconds,
        personalityId: activePersonality.id,
      });
      if (token !== round.current) return;
      setEvaluation(result);
      setActiveTab("scorecard");
      if (window.innerWidth < 1024) requestAnimationFrame(() => document.getElementById("interview-feedback")?.scrollIntoView({ block: "center" }));
    } catch {
      if (token === round.current) setStatusError("Couldn’t grade your answer. Check your connection and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const latestPrompt = conversation.findLast(turn => turn.role === "interviewer")?.text
    ?? activeSession?.openingGreeting ?? currentQ.question;

  const speakCurrentQuestion = () => {
    if (isAiSpeaking || isFeedbackSpeaking) {
      speechId.current++;
      stopBrowserSpeech();
      setIsAiSpeaking(false);
      setIsFeedbackSpeaking(false);
      return;
    }
    speakLine(latestPrompt, activePersonality);
  };

  const speakFeedback = () => {
    if (!evaluation || !synthSupported) return;
    if (isFeedbackSpeaking) {
      speechId.current++;
      stopBrowserSpeech();
      setIsFeedbackSpeaking(false);
      return;
    }
    const intro = activePersonality.debriefIntroPrefix || "Session complete.";
    const spoken = `${intro} ${evaluation.engine === "rubric-nlp" ? "Your keyword estimate is" : "You scored"} ${evaluation.overallScore} out of 100. ${evaluation.detailedSummary} ${evaluation.improvements[0] ?? ""}`;
    speakLine(spoken, activePersonality, () => setIsFeedbackSpeaking(false));
    setIsFeedbackSpeaking(true);
  };

  useEffect(() => {
    const sessionVersion = round;
    const voiceVersion = speechId;
    return () => {
      sessionVersion.current++;
      voiceVersion.current++;
      isRecordingRef.current = false;
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.onresult = null;
        try { recognitionRef.current.stop(); } catch { /* already stopped */ }
      }
      if (pcRef.current) pcRef.current.close();
      stopAudioMeter();
      stopBrowserSpeech();
    };
  }, [stopAudioMeter]);

  const orbPhase: OrbPhase = isAnalyzing || isThinking || isLiveConnecting || isStartingSession
    ? "thinking"
    : isLiveCall
    ? isAiSpeaking
      ? "speaking"
      : "live"
    : isRecording
    ? "listening"
    : isAiSpeaking || isFeedbackSpeaking
    ? "speaking"
    : "idle";

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const matchedBrowserVoice = useMemo(
    () => pickVoiceForPersonality(availableVoices, activePersonality, selectedBrowserVoiceName || undefined),
    [availableVoices, activePersonality, selectedBrowserVoiceName]
  );

  return (
    <div className={brand.brand + " " + css.studio} data-active={!!activeSession}>
      <div className="flex-1 min-h-0 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-4 flex flex-col gap-3">
        {/* Compact Studio Header */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className={css.title}>Voice <em>interview</em></h1>
            {activeSession && <span className={css.lock}><Lock size={13} />{activePersonality.name}</span>}
          </div>

          <div className={css.tools}>
            {!activeSession && voiceStatus?.realtimeEnabled && (
              <div className="inline-flex rounded-xl border border-border bg-card p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  aria-pressed={engineMode === "realtime"}
                  onClick={() => setEngineMode("realtime")}
                  disabled={Boolean(activeSession) || isStartingSession}
                  className={`px-2.5 py-1 rounded-lg transition-colors disabled:opacity-60 ${
                    engineMode === "realtime"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Live Call
                </button>
                <button
                  type="button"
                  aria-pressed={engineMode === "guided"}
                  onClick={() => setEngineMode("guided")}
                  disabled={Boolean(activeSession) || isStartingSession}
                  className={`px-2.5 py-1 rounded-lg transition-colors disabled:opacity-60 ${
                    engineMode === "guided"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Guided
                </button>
              </div>
            )}

            <div className="relative" ref={settingsRef}>
              <button
                type="button"
                aria-label="Audio settings" aria-expanded={showVoiceSettings}
                onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                className={`h-8 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  showVoiceSettings
                    ? "bg-primary/15 border-primary text-primary"
                    : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Audio Settings</span>
              </button>

              <AnimatePresence>
                {showVoiceSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="fixed top-32 right-4 sm:absolute sm:right-0 sm:top-full max-h-[65dvh] overflow-auto mt-2 w-80 max-w-[calc(100vw-2rem)] bg-card text-card-foreground rounded-2xl border border-border shadow-2xl p-4 z-50 text-left space-y-3.5"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-border">
                      <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-primary" /> Voice Engine Settings
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-muted/40 border border-border space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">{activePersonality.name}</span>
                        {activeSession && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary">
                            <Lock className="w-2.5 h-2.5" /> Locked
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Formality: {activePersonality.formalityLevel} · Speed: {activePersonality.speakingSpeedLabel}
                      </p>
                      {activeSession && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowVoiceSettings(false);
                            void resetToPersonalityLobby();
                          }}
                          className="text-[11px] font-semibold text-primary hover:underline pt-0.5"
                        >
                          End session to change personality
                        </button>
                      )}
                    </div>

                    {engineMode === "guided" && <div className="space-y-2 text-xs">
                      <label className="flex items-center justify-between gap-2 cursor-pointer">
                        <span className="font-semibold text-foreground">Adaptive Follow-Ups</span>
                        <input
                          type="checkbox"
                          checked={autoFollowUp}
                          onChange={(e) => setAutoFollowUp(e.target.checked)}
                          className="h-4 w-4 accent-primary"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 cursor-pointer">
                        <span className="font-semibold text-foreground">Hands-free · send after a pause</span>
                        <input
                          type="checkbox"
                          checked={handsFreeEndOfTurn}
                          onChange={(e) => setHandsFreeEndOfTurn(e.target.checked)}
                          className="h-4 w-4 accent-primary"
                        />
                      </label>
                    </div>}

                    {voiceStatus?.realtimeEnabled && (
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                          OpenAI Voice Override (Default: {activePersonality.voiceCharacteristics.preferredOpenAiVoice})
                        </label>
                        <select
                          value={openAiVoiceOverride}
                          onChange={(e) => setOpenAiVoiceOverride(e.target.value)}
                          disabled={isLiveCall}
                          className="w-full bg-background border border-border rounded-xl px-2.5 py-1.5 text-xs font-medium"
                        >
                          <option value="">
                            Auto ({activePersonality.voiceCharacteristics.preferredOpenAiVoice})
                          </option>
                          {voiceStatus.availableVoices.map((v) => (
                            <option key={v} value={v}>
                              {OPENAI_VOICE_LABELS[v] ?? v}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {availableVoices.length > 0 && (
                      <div>
                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                          Speech Voice (Auto: {matchedBrowserVoice?.name ?? "Default"})
                        </label>
                        <select
                          value={selectedBrowserVoiceName}
                          onChange={(e) => setSelectedBrowserVoiceName(e.target.value)}
                          className="w-full bg-background border border-border rounded-xl px-2.5 py-1.5 text-xs font-medium truncate"
                        >
                          <option value="">Auto match personality</option>
                          {availableVoices.map((v) => (
                            <option key={v.name} value={v.name}>
                              {v.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {activeSession && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void resetToPersonalityLobby()}
                className="h-8 px-2.5 rounded-xl text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                Back to setup
              </Button>
            )}

            <Link
              href="/interview-prep"
              className="h-8 px-3 rounded-xl text-xs font-semibold border border-border text-foreground hover:bg-muted transition-colors hidden sm:inline-flex items-center"
            >
              Question bank
            </Link>
          </div>
        </div>

        {!activeSession ? (
          <section className={css.lobby} aria-label="Interview setup">
            <div className={css.setup}>
              <h2>What do you want to <em>practice?</em></h2>
              <p>{reason || "Pick a topic and an interviewer for a short practice round."}</p>
              <label className={css.topic}>Topic
                <select value={currentQuestionIndex} disabled={isStartingSession}
                  onChange={e => switchQuestion(Number(e.target.value))}>
                  {questions.map((q, index) => <option key={q.id} value={index}>{index + 1}. {q.category}</option>)}
                </select>
              </label>
              <div className={css.formats} role="group" aria-label="Opening style">
                {["Scenario", "Exact question"].map((name, index) =>
                  <button key={name} type="button" disabled={isStartingSession}
                    aria-pressed={adaptive === (index === 0)} onClick={() => setAdaptive(index === 0)}>{name}</button>)}
              </div>
              <PersonalitySelector disabled={isStartingSession} personalities={personalities} selectedId={selectedPersonality.id}
                onSelect={p => {
                  stopBrowserSpeech();
                  setPreviewingId(null);
                  userPickedPersonalityRef.current = true;
                  setSelectedPersonalityId(p.id);
                }} />
              {synthSupported && <button className={css.sample} type="button"
                disabled={isStartingSession} onClick={() => handlePreviewPersonality(selectedPersonality)}>
                {previewingId ? <VolumeX size={17} /> : <Volume2 size={17} />}
                {previewingId ? "Stop sample" : "Preview browser voice"}
              </button>}
            </div>
            <div className={css.board}>
              <div className={css.coach}>
                <Image src="/images/interview-coach.webp" width={108} height={108} alt="" loading="eager" />
                <div><small>AI interviewer</small><strong>{selectedPersonality.name}</strong></div>
              </div>
              <div aria-live="polite" className={css.prompt}>
                <small>{adaptive ? "Practice focus" : "Opening question"} · {currentQuestionIndex + 1} of {questions.length}</small>
                <p>{currentQ.question}</p>
              </div>
              {adaptive && <p className={css.notice}>Your interviewer may open with a practical version of this question and follow up on your decisions.</p>}
              <p className={css.notice}>{engineMode === "realtime"
                ? "Live call uses your mic and sends audio to OpenAI. The live voice differs from the browser sample."
                : handsFreeEndOfTurn ? "Hands-free is on. Pause to send. The mic reopens after each follow-up." : "Type or speak. Tap the mic to start, then tap again to send."}</p>
              <p className={css.disclosure}>AI features may send your words to OpenAI or Gemini. Grading may save your transcript and feedback to your account. Leave out private details.</p>
              <button className={css.start} type="button" disabled={isStartingSession || loadingSetup}
                onClick={() => void handleStartSession()}>
                <Play size={18} fill="currentColor" />
                {loadingSetup ? "Loading preferences…" : isStartingSession ? "Starting…" :
                  engineMode === "realtime" ? "Start live call" : "Start guided interview"}
              </button>
            </div>
          </section>
        ) : (
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
            {/* LEFT STAGE (Col 5): Prompt + Smooth Voice Orb Arena */}
            <div className="lg:col-span-5 flex flex-col min-h-0 bg-card rounded-3xl border border-border p-5 justify-between relative overflow-y-auto">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-72 rounded-full bg-primary/10 blur-3xl"
              />

              <div className="relative space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                    {currentQ.category}
                  </span>
                  <button
                    type="button"
                    hidden={isLiveCall || isLiveConnecting}
                    disabled={isLiveCall || isRecording || isLiveConnecting || finalizing}
                    onClick={speakCurrentQuestion}
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold inline-flex items-center gap-1.5 transition-all ${
                      isAiSpeaking
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted/60 border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {isAiSpeaking ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-primary" />
                    )}
                    {isAiSpeaking ? "Mute" : "Replay"}
                  </button>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                  &ldquo;{conversation.length > 1 ? latestPrompt : activeSession.openingQuestion ?? currentQ.question}&rdquo;
                </h2>
                <div className={css.progress}>{activeSession.level ?? "Core"} · {conversation.filter(t => t.role === "candidate").length} {conversation.filter(t => t.role === "candidate").length === 1 ? "answer" : "answers"} so far</div>

              </div>

              <div className="relative flex flex-col items-center justify-center my-auto py-2">
                <div className="h-9 hidden lg:flex items-center justify-center gap-1 mb-1">
                  {spectrumBars.map((level, i) => (
                    <motion.div
                      key={i}
                      className={`w-1 rounded-full transition-colors ${
                        isLiveCall
                          ? "bg-emerald-500"
                          : isRecording
                          ? "bg-sky-500"
                          : isAiSpeaking
                          ? "bg-teal-500"
                          : "bg-muted-foreground/25"
                      }`}
                      animate={{
                        height:
                          isRecording || isLiveCall
                            ? `${Math.max(6, Math.round(level * 34))}px`
                            : isAiSpeaking
                            ? `${8 + ((i * 5) % 14)}px`
                            : "6px",
                      }}
                      transition={{ duration: 0.08 }}
                    />
                  ))}
                </div>

                {evaluation ? <button className={css.complete} type="button" onClick={() => void nextRound()}>Next round →</button> : <VoiceOrb
                  phase={orbPhase}
                  audioLevel={audioLevel}
                  disabled={isThinking || isAnalyzing || isLiveConnecting || finalizing}
                  live={isLiveCall} muted={isMicMuted}
                  onClick={isLiveCall ? toggleLiveMicMute : toggleRecording}
                />}

                <p role="status" className="mt-1 text-sm font-medium text-muted-foreground text-center">
                  {evaluation ? "Round complete · Review your feedback" : finalizing ? "Finishing transcription…" : isLiveConnecting
                    ? `Connecting ${activePersonality.name} voice...`
                    : isLiveCall
                    ? `${isMicMuted ? "Muted · tap to unmute" : waitingForText ? "Listening…" : isAiSpeaking ? "Interviewer speaking" : "Mic on · tap to mute"} · ${formatTime(recordingSeconds)}`
                    : isRecording
                    ? `Listening · ${formatTime(recordingSeconds)} · ${handsFreeEndOfTurn ? "Pause to send" : "Tap to send"}`
                    : isThinking
                    ? `${activePersonality.name} is thinking...`
                    : isAiSpeaking
                    ? `${activePersonality.name} is speaking...`
                    : "Tap the mic to speak or type your answer"}
                </p>

                {statusError && (
                  <p role="alert" className="mt-2 text-[11px] font-medium text-rose-500 text-center">
                    {statusError}
                  </p>
                )}
              </div>

              <div className="relative pt-3 border-t border-border/80 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {isLiveCall && <Button type="button" variant="outline" size="sm" onClick={stopLiveCall}>
                    <PhoneOff size={16} /> End call
                  </Button>}
                </div>

                <Button
                  type="button"
                  onClick={() => void handleAnalyzeAnswer()}
                  disabled={!!evaluation || (!combinedCandidateTranscript && !isRecording) || isAnalyzing || isThinking || waitingForText || finalizing || isLiveConnecting}
                  className="h-9 px-4 rounded-xl text-xs font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
                >
                  <Sparkles className={`w-3.5 h-3.5 mr-1.5 ${isAnalyzing ? "animate-spin" : ""}`} />
                  {evaluation ? "Graded" : waitingForText || finalizing ? "Transcribing…" : isAnalyzing ? "Grading..." : "Finish & Grade"}
                </Button>
              </div>
            </div>

            {/* RIGHT STAGE (Col 7): Live Two-Way Conversation + Scorecard Tabs */}
            <div className="lg:col-span-7 flex flex-col min-h-0 bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-2 sm:px-5 py-3 border-b border-border bg-muted/20">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={activeTab === "chat"} onClick={() => setActiveTab("chat")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                      activeTab === "chat"
                        ? "bg-background text-foreground shadow-xs border border-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-primary" />
                    Conversation
                    <span className="px-1.5 py-0.2 rounded-full bg-primary/10 text-primary text-[10px]">
                      {conversation.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={activeTab === "scorecard"} onClick={() => setActiveTab("scorecard")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
                      activeTab === "scorecard"
                        ? "bg-background text-foreground shadow-xs border border-border"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Award className="w-3.5 h-3.5 text-primary" />
                    Scorecard
                    {evaluation && (
                      <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-[10px]">
                        {evaluation.overallScore}
                      </span>
                    )}
                  </button>
                </div>


              </div>

              {activeTab === "chat" ? (
                <div className="flex-1 min-h-0 flex flex-col">
                  <div
                    ref={chatScrollRef}
                    className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3 [scrollbar-width:thin]"
                  >
                    {conversation.map((turn, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className={`flex items-start gap-2.5 ${turn.role === "candidate" ? "justify-end" : "justify-start"}`}
                      >
                        {turn.role === "interviewer" && (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-sky-500 text-white shadow-xs">
                            <Bot className="h-3.5 w-3.5" />
                          </div>
                        )}
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                            turn.role === "interviewer"
                              ? "bg-muted/50 border border-border/80 text-foreground rounded-tl-sm"
                              : "bg-primary text-primary-foreground rounded-tr-sm shadow-xs"
                          }`}
                        >
                          {turn.text}
                        </div>
                        {turn.role === "candidate" && (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                            <User className="h-3.5 w-3.5" />
                          </div>
                        )}
                      </motion.div>
                    ))}

                    {liveUserDelta && (
                      <div className="flex justify-end">
                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-primary/75 px-4 py-2.5 text-sm text-primary-foreground">
                          {liveUserDelta}...
                        </div>
                      </div>
                    )}

                    {liveAssistantDelta && (
                      <div className="flex items-start gap-2.5">
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-sky-500 text-white">
                          <Bot className="h-3.5 w-3.5" />
                        </div>
                        <div className="max-w-[82%] rounded-2xl rounded-tl-sm border border-border bg-muted/50 px-4 py-2.5 text-sm">
                          {liveAssistantDelta}...
                        </div>
                      </div>
                    )}

                    {isRecording && draftTranscript && (
                      <div className="flex justify-end">
                        <div className="max-w-[82%] rounded-2xl rounded-tr-sm border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm text-foreground">
                          {draftTranscript} <span className="animate-pulse text-sky-500">▍</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {!evaluation && (activeSession.hint || coachingHint) && <details key={conversation.length} className={css.hint}>
                    <summary>Need a hint?</summary>{activeSession.hint || coachingHint}
                  </details>}
                  <div className="shrink-0 border-t border-border bg-muted/20 px-4 py-3 space-y-2">
                    <div className="flex items-end gap-2">
                      <textarea
                        aria-label="Your answer"
                        disabled={!!evaluation || isRecording || isLiveCall || isLiveConnecting || finalizing || isAnalyzing}
                        value={draftTranscript}
                        onChange={(e) => {
                          mixedInput.current = true;
                          setEvaluation(null);
                          setDraftTranscript(e.target.value);
                          committedTranscriptRef.current = e.target.value;
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.nativeEvent.isComposing && !isThinking && !e.shiftKey && draftTranscript.trim() && !isRecording && !isLiveCall) {
                            e.preventDefault();
                            void submitCandidateTurn(draftTranscript);
                          }
                        }}
                        placeholder={isLiveCall ? "Live captions appear above" : "Type an answer or use the microphone…"}
                        rows={2}
                        className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                      />
                      <Button
                        type="button"
                        size="icon"
                        disabled={!!evaluation || !draftTranscript.trim() || isThinking || isRecording || isLiveCall || isLiveConnecting || isAnalyzing || finalizing}
                        onClick={() => void submitCandidateTurn(draftTranscript)}
                        className="h-10 w-10 shrink-0 rounded-xl"
                        title="Send turn to Myth AI"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground px-0.5">
                      <div className="flex items-center gap-3">

                        {draftTranscript && !isRecording && !finalizing && !isAnalyzing && (
                          <button
                            type="button"
                            onClick={() => {
                              setDraftTranscript("");
                              committedTranscriptRef.current = "";
                            }}
                            className="hover:text-foreground"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      <span>Enter sends · Shift+Enter new line</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4 [scrollbar-width:thin]">
                  {evaluation ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
                        <div>
                          <h3 id="interview-feedback" className="font-bold text-foreground">Practice feedback</h3>
                          <p className="text-xs text-muted-foreground">
                            {evaluation.engine === "openai"
                              ? "OpenAI Structured Rubric"
                              : evaluation.engine === "gemini"
                              ? "Gemini Rubric AI"
                              : "Keyword-based estimate"}{" "}
                            · Based on your answers
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          {synthSupported && (
                            <button
                              type="button"
                              onClick={speakFeedback}
                              className="px-2.5 py-1.5 rounded-xl border border-border text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted"
                            >
                              {isFeedbackSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-primary" />}
                              {isFeedbackSpeaking ? "Stop" : "Hear Debrief"}
                            </button>
                          )}
                          <div className="text-right">
                            <div className="text-2xl font-black text-primary leading-none">{evaluation.overallScore}/100</div>
                            <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                              {evaluation.overallScore >= 82
                                ? "Strong coverage"
                                : evaluation.overallScore >= 65
                                ? "Solid · Add Depth"
                                : "Needs Detail"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">{evaluation.detailedSummary}</p>
                      <p className="text-xs text-muted-foreground">{evaluation.application == null ? "Transcript estimate." : "Accuracy 40% · Depth 25% · Application 20% · Reasoning 10% · Clarity 5%."} Voice and accent are not scored.</p>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {[
                          { label: "Accuracy", val: evaluation.accuracy, bar: "bg-primary" },
                          { label: "Depth", val: evaluation.depth, bar: "bg-violet-500" },
                          ...(evaluation.application == null ? [] : [
                            { label: "Application", val: evaluation.application, bar: "bg-primary" },
                            { label: "Reasoning", val: evaluation.reasoning, bar: "bg-primary" },
                          ]),
                          { label: "Clarity", val: evaluation.clarity, bar: "bg-emerald-500" },

                        ].map((m) => (
                          <div key={m.label} className="p-3 rounded-xl bg-muted/40 border border-border">
                            <span className="text-[11px] text-muted-foreground font-semibold">{m.label}</span>
                            <div className="text-xl font-black text-foreground mt-0.5">{m.val}%</div>
                            <div className="w-full bg-border rounded-full h-1.5 mt-1.5">
                              <div className={`${m.bar} h-1.5 rounded-full`} style={{ width: `${m.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted/40 border border-border font-semibold">
                          <Gauge className="w-3.5 h-3.5 text-primary" />
                          Pace: {evaluation.wpm > 0 ? `${evaluation.wpm} WPM` : "Not measured"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted/40 border border-border font-semibold">
                          Fillers: {evaluation.fillerCount}
                          {evaluation.fillerWords.length > 0 ? ` (${evaluation.fillerWords.join(", ")})` : ""}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                          <h4 className="font-bold text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 mb-2">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Covered Key Concepts
                          </h4>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {evaluation.coveredKeyPoints.length ? (
                              evaluation.coveredKeyPoints.map((pt, i) => <li key={i}>✓ {pt}</li>)
                            ) : (
                              <li>No rubric concepts detected yet.</li>
                            )}
                          </ul>
                        </div>
                        <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20">
                          <h4 className="font-bold text-xs text-amber-800 dark:text-amber-300 flex items-center gap-1.5 mb-2">
                            <AlertCircle className="w-3.5 h-3.5" /> Missed Key Concepts
                          </h4>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {evaluation.missedKeyPoints.length ? (
                              evaluation.missedKeyPoints.map((pt, i) => <li key={i}>• {pt}</li>)
                            ) : (
                              <li className="text-emerald-800 dark:text-emerald-300">No additional points flagged.</li>
                            )}
                          </ul>
                        </div>
                      </div>

                      {evaluation.improvements.length > 0 && <section className={css.tip}>
                        <h4>Try this next</h4>
                        <p>{evaluation.improvements[0]}</p>
                      </section>}
                      <RoundReview result={evaluation} sessionId={activeSession.sessionId} next={() => void nextRound()} />
                      {evaluation.refinedSampleAnswer && (
                        <div className="pt-2 border-t border-border">
                          <button
                            type="button"
                            onClick={() => setShowReferenceAnswer(!showReferenceAnswer)}
                            className="text-xs font-bold text-primary hover:underline"
                          >
                            {showReferenceAnswer ? "Hide Reference Answer" : "Compare with Reference Answer"}
                          </button>
                          {showReferenceAnswer && (
                            <p className="mt-2 rounded-xl bg-muted/40 border border-border p-3.5 text-xs leading-relaxed text-foreground">
                              {evaluation.refinedSampleAnswer}
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="py-12 text-center space-y-2 text-muted-foreground">
                      <Award className="w-8 h-8 mx-auto text-primary/60" />
                      <p className="text-sm font-semibold text-foreground">No evaluation yet</p>
                      <p className="text-xs max-w-sm mx-auto">
                        Speak or type your answer in Live Conversation, then click <strong>Finish &amp; Grade</strong> to see your practice feedback.
                      </p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-border">
                    <SavedAnswers saved={evaluation?.saved} key={String(evaluation?.saved)}
                      questionId={currentQ.id}
                      answer={combinedCandidateTranscript}
                      sessionId={activeSession.sessionId}
                      personalityId={activePersonality.id}
                      score={evaluation?.overallScore ?? null}
                      feedback={evaluation?.detailedSummary ?? null}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
