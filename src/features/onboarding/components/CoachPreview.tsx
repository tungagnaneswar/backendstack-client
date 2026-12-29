import Image from "next/image";
import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import type { InterviewerPersonality } from "@/features/interview-prep/services/voiceInterviewService";
import { isSpeechSynthesisSupported, speakWithPersonality, stopBrowserSpeech } from "@/features/interview-prep/services/voiceSpeechEngine";
import type { DailyGoalMinutes, PrimaryTrack } from "../services/onboardingService";
import { getTrackOption } from "../types";
import styles from "./setup.module.css";

export const styleNames: Record<string, { name: string; description: string; opening: string }> = {
  friendly_conversational: { name: "Conversational", description: "Relaxed and curious", opening: "Let’s talk it through." },
  professional: { name: "Professional", description: "Formal and focused", opening: "Let’s begin." },
  friendly_mentor: { name: "Mentor", description: "Patient and supportive", opening: "Take your time. Think out loud." },
  strict_technical: { name: "Technical", description: "Direct and precise", opening: "Be specific." },
};

function SampleButton({ voice, text }: { voice: InterviewerPersonality; text: string }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!playing) return;
    return stopBrowserSpeech;
  }, [playing]);

  if (failed || !isSpeechSynthesisSupported()) {
    return <small>Voice preview is unavailable on this device.</small>;
  }
  function toggle() {
    if (playing) return setPlaying(false);
    try {
      setPlaying(true);
      speakWithPersonality(text, voice, {
        onEnd: () => setPlaying(false),
        onError: () => setFailed(true),
      });
    } catch {
      setFailed(true);
      setPlaying(false);
    }
  }

  return <>
    <button type="button" onClick={toggle}>
      {playing ? <Square size={14} fill="currentColor" /> : <Volume2 size={17} />}
      {playing ? "Stop sample" : "Hear sample"}
    </button>
    <small>Browser voice · No mic needed</small>
  </>;
}

const paceTips = {
  15: "Try one question a day. Explain your answer out loud.",
  30: "Try a short lesson, then practise what you learned.",
  60: "Try a mock interview and leave time to review your answers.",
};

export function CoachPreview({ firstName, minutes, interview, track, personality, saving }: {
  firstName: string;
  minutes: DailyGoalMinutes | null;
  interview: boolean;
  track: PrimaryTrack | null;
  personality?: InterviewerPersonality;
  saving: boolean;
}) {
  const opening = personality && styleNames[personality.id]?.opening;
  const sample = [opening, track ? getTrackOption(track).sample : "What have you built recently?"].filter(Boolean).join(" ");
  const greeting = firstName && firstName.length < 22 ? "Hi, " + firstName + "!" : "Hi there!";

  return (
    <aside className={styles.coach} aria-label={interview ? "Sample interview question" : "Your learning plan"}>
      <div className={styles.bubble} key={interview ? sample : minutes}>
        {interview ? sample : <>
          <strong>{greeting}</strong> {minutes
            ? paceTips[minutes]
            : "Let’s find a pace that fits your day."}
        </>}
      </div>
      <Image src="/images/interview-coach.webp" width={800} height={800} alt="" loading="eager" sizes="(max-width: 820px) 90px, 320px" />
      {interview && <div className={styles.sample}>
        {personality && !saving && <SampleButton key={sample + personality.id} text={sample} voice={personality} />}
      </div>}
    </aside>
  );
}
