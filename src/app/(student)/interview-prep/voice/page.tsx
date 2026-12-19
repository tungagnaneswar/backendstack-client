import { VoiceInterviewPrep } from "@/features/interview-prep/components/VoiceInterviewPrep";
import { getVoicePrompts } from "@/shared/api/catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voice AI Interview Prep",
  description: "Practice technical and behavioral interview questions with Myth AI voice simulations and get instant feedback on clarity, accuracy, and confidence.",
};

export default async function VoiceInterviewPrepPage() {
  const questions = await getVoicePrompts();
  if (!questions.length) return <p className="pt-28 text-center">No voice prompts published yet.</p>;
  return <VoiceInterviewPrep questions={questions} />;
}
