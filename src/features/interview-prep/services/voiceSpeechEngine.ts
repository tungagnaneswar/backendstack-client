import type { InterviewerPersonality } from "./voiceInterviewService";

const VOICE_HINT_NAME_PRIORITY: Record<string, string[]> = {
  young_male_natural: [
    "brian", "ryan", "liam", "luke", "andrew", "steffan", "guy", "daniel", "aaron", "alex", "oliver",
  ],
  warm_mentor_male: [
    "andrew", "steffan", "william", "guy", "arthur", "oliver", "thomas", "brian", "matthew",
  ],
  balanced_male: [
    "christopher", "roger", "guy", "mark", "david", "george", "thomas", "alex",
  ],
  direct_male: [
    "eric", "christopher", "davis", "roger", "steffan", "mark", "david",
  ],
};

const NATURAL_ENGINE_RX = /natural|neural|online/i;

/**
 * Resolves the closest matching browser SpeechSynthesis voice for an {@link InterviewerPersonality}
 * in priority order of the personality's target timbre while honoring any manual override.
 */
export function pickVoiceForPersonality(
  voices: SpeechSynthesisVoice[],
  personality?: InterviewerPersonality | null,
  preferredName?: string
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  if (preferredName) {
    const manual = voices.find((v) => v.name === preferredName);
    if (manual) return manual;
  }

  const enVoices = voices.filter((v) => v.lang.startsWith("en"));
  const pool = enVoices.length ? enVoices : voices;

  const hint = personality?.voiceCharacteristics?.providerVoices?.web_speech ?? "young_male_natural";
  const rankedNames = VOICE_HINT_NAME_PRIORITY[hint] ?? VOICE_HINT_NAME_PRIORITY.young_male_natural;

  // 1. Prefer high-quality natural/neural/online voice matching the personality's priority list in order
  for (const keyword of rankedNames) {
    const rx = new RegExp(`\\b${keyword}\\b`, "i");
    const match = pool.find((v) => NATURAL_ENGINE_RX.test(v.name) && rx.test(v.name));
    if (match) return match;
  }

  // 2. Match any standard OS/Google voice matching the personality's priority list
  for (const keyword of rankedNames) {
    const rx = new RegExp(`\\b${keyword}\\b`, "i");
    const match = pool.find((v) => rx.test(v.name));
    if (match) return match;
  }

  const anyMale = pool.find((v) => /\bmale\b|david|mark|george|james|thomas|daniel/i.test(v.name));
  if (anyMale) return anyMale;

  return pool.find((v) => NATURAL_ENGINE_RX.test(v.name)) ?? pool[0];
}

export function stopBrowserSpeech(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Speaks a line of text using the personality's pitch, speakingSpeed, and matched voice profile.
 */
export function speakWithPersonality(
  text: string,
  personality: InterviewerPersonality,
  options?: {
    voiceNameOverride?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isSpeechSynthesisSupported()) {
    options?.onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const pitch = personality.voiceCharacteristics?.pitch ?? 1.0;
  const speed = personality.speakingSpeed ?? 1.0;

  utterance.pitch = Math.max(0.7, Math.min(1.5, pitch));
  utterance.rate = Math.max(0.75, Math.min(1.35, speed));

  const voices = window.speechSynthesis.getVoices();
  const chosen = pickVoiceForPersonality(voices, personality, options?.voiceNameOverride);
  if (chosen) {
    utterance.voice = chosen;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = (event) => {
    if (event.error !== "canceled" && event.error !== "interrupted") options?.onError?.();
    options?.onEnd?.();
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Speaks a personality's short preview sample line so candidates can audition tones before starting.
 */
export function previewPersonalityVoice(
  personality: InterviewerPersonality,
  options?: {
    voiceNameOverride?: string;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  const sample =
    personality.voiceCharacteristics?.previewSampleText ||
    `Hi, I am your ${personality.name} interviewer.`;
  speakWithPersonality(sample, personality, options);
}
