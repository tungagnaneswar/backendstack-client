import { apiClient } from "@/shared/api/client";

export interface VoiceProfile {
  toneDescription: string;
  previewSampleText: string;
  defaultVoiceProvider: string;
  providerVoices: Record<string, string>;
  preferredOpenAiVoice: string;
  pitch: number;
  speakingSpeed: number;
  speakingSpeedLabel: string;
}

export interface InterviewerPersonality {
  id: string;
  name: string;
  tagline: string;
  description: string;
  characteristics: string[];
  communicationStyle: string;
  voiceCharacteristics: VoiceProfile;
  speakingSpeed: number;
  speakingSpeedLabel: string;
  formalityLevel: string;
  emotionalExpressiveness: string;
  humourLevel: string;
  conversationBehaviour: string[];
  interviewBehaviour: string[];
  openingGreetingTemplate: string;
  debriefIntroPrefix: string;
  isDefault: boolean;
}

export interface PersonalityCatalog {
  defaultPersonalityId: string;
  personalities: InterviewerPersonality[];
}

export interface VoiceSessionState {
  sessionId: string;
  personality: InterviewerPersonality;
  resolvedVoice: string;
  openingGreeting: string;
  mode: "realtime" | "guided";
  locked: boolean;
  persisted: boolean;
  startedAt: string;
  openingQuestion?: string;
  level?: string;
  hint?: string;
  local?: boolean;
}

export interface VoiceStatus {
  realtimeEnabled: boolean;
  aiEvaluationEnabled: boolean;
  mode: "openai-realtime" | "gemini-coach" | "hybrid-local-coach";
  realtimeModel: string;
  availableVoices: string[];
  defaultPersonalityId?: string;
  personalities?: InterviewerPersonality[];
}

export interface VoiceTurn {
  role: "interviewer" | "candidate";
  text: string;
}

export interface RealtimeSession {
  sessionId?: string | null;
  clientSecret: string;
  expiresAt: string;
  model: string;
  callUrl: string;
  voice: string;
  personalityId: string;
  instructions: string;
}

export interface VoiceFollowUpResult {
  shouldFollowUp: boolean;
  replyText: string;
  coachingHint: string;
  coveredTopics: string[];
  missingTopics: string[];
  engine: string;
  personalityId: string;
}

export interface VoiceEvaluationResult {
  overallScore: number;
  accuracy: number;
  depth: number;
  clarity: number;
  confidence: number;
  application?: number;
  reasoning?: number;
  evidence?: Record<string,string>;
  references?: { title: string; url: string }[];
  saved?: boolean;
  wpm: number;
  fillerCount: number;
  fillerWords: string[];
  coveredKeyPoints: string[];
  missedKeyPoints: string[];
  strengths: string[];
  improvements: string[];
  detailedSummary: string;
  refinedSampleAnswer: string;
  engine: string;
  personalityId?: string;
}

/**
 * Fallback display metadata when the API status request is still loading or unreachable.
 * System prompts remain strictly server-side and are never stored on the client.
 */
export const FALLBACK_PERSONALITIES: InterviewerPersonality[] = [
  {
    id: "friendly_conversational",
    name: "Friendly & Conversational",
    tagline: "Relaxed and curious",
    description:
      "A friendly peer who listens and asks one question at a time.",
    characteristics: [
      "Warm & approachable",
      "Natural conversational flow",
      "Expressive & upbeat",
      "Balanced technical depth",
    ],
    communicationStyle: "Warm, relaxed, smooth peer engineer using natural phrasing.",
    voiceCharacteristics: {
      toneDescription: "Youthful, warm, smooth and upbeat conversational voice",
      previewSampleText:
        "Hey there! Glad we get to practice together today. Take your time, speak naturally, and let's walk through this problem step by step.",
      defaultVoiceProvider: "openai",
      providerVoices: { openai: "verse", web_speech: "young_male_natural" },
      preferredOpenAiVoice: "verse",
      pitch: 1.07,
      speakingSpeed: 1.01,
      speakingSpeedLabel: "Natural (1.01x)",
    },
    speakingSpeed: 1.01,
    speakingSpeedLabel: "Natural (1.01x)",
    formalityLevel: "Low-Medium",
    emotionalExpressiveness: "High",
    humourLevel: "Light",
    conversationBehaviour: [
      "Natural pauses and warm conversational acknowledgements.",
      "Concise 1-2 sentence turns without robotic lists.",
    ],
    interviewBehaviour: [
      "Balances fundamentals with real-world trade-offs through natural curiosity.",
    ],
    openingGreetingTemplate: "Hey! Really glad we're practicing together. Let's chat about {category}: {question}",
    debriefIntroPrefix: "Nice session!",
    isDefault: true,
  },
];

export const voiceInterviewService = {
  async getStatus(): Promise<VoiceStatus> {
    const res = await apiClient.get<{ data: VoiceStatus }>("/interview/voice/status");
    return res.data.data;
  },

  async getPersonalities(): Promise<PersonalityCatalog> {
    const res = await apiClient.get<{ data: PersonalityCatalog }>("/interview/voice/personalities");
    return res.data.data;
  },

  async recommend() {
    const res = await apiClient.get<{ data?: { questionId: string; reason: string } }>("/interview/voice/recommendation");
    return res.data.data;
  },

  async rate(sessionId: string, rating: string) {
    await apiClient.post(`/interview/voice/sessions/${sessionId}/feedback`, { rating });
  },

  async startSession(payload: {
    adaptive?: boolean;
    questionId: string;
    question: string;
    category: string;
    expectedKeyPoints: string[];
    personalityId: string;
    mode: "realtime" | "guided";
    voiceOverride?: string;
  }): Promise<VoiceSessionState> {
    const res = await apiClient.post<{ data: VoiceSessionState }>("/interview/voice/sessions", payload);
    return res.data.data;
  },

  async createRealtimeSession(payload: {
    sessionId?: string | null;
    questionId: string;
    question: string;
    category: string;
    expectedKeyPoints: string[];
    voice?: string;
    personalityId: string;
  }): Promise<RealtimeSession> {
    const res = await apiClient.post<{ data: RealtimeSession }>("/interview/voice/session", payload);
    return res.data.data;
  },

  async requestFollowUp(payload: {
    sessionId?: string | null;
    question: string;
    category: string;
    expectedKeyPoints: string[];
    conversation: VoiceTurn[];
    durationSeconds: number;
    personalityId: string;
  }): Promise<VoiceFollowUpResult> {
    const res = await apiClient.post<{ data: VoiceFollowUpResult }>("/interview/voice/follow-up", payload);
    return res.data.data;
  },

  async evaluateInterview(payload: {
    sessionId?: string | null;
    questionId: string;
    question: string;
    category: string;
    expectedKeyPoints: string[];
    suggestedAnswer: string;
    transcript: string;
    conversation: VoiceTurn[];
    durationSeconds: number;
    personalityId: string;
  }): Promise<VoiceEvaluationResult> {
    const res = await apiClient.post<{ data: VoiceEvaluationResult }>("/interview/voice/evaluate", payload);
    return res.data.data;
  },

  async transcribeAudio(blob: Blob, filename = "answer.webm"): Promise<{ text: string; engine: string }> {
    const form = new FormData();
    form.append("file", blob, filename);
    const res = await apiClient.post<{ data: { text: string; engine: string } }>(
      "/interview/voice/transcribe",
      form,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return res.data.data;
  },
};
