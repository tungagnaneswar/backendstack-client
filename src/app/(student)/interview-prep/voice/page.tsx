import { VoiceInterviewPrep } from "@/features/interview-prep/components/VoiceInterviewPrep";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice AI Interview Prep | Gnanadhan",
  description: "Practice technical and behavioral interview questions with Myth AI voice simulations and get instant feedback on clarity, accuracy, and confidence.",
};

export default function VoiceInterviewPrepPage() {
  return <VoiceInterviewPrep />;
}
