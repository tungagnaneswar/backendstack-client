import { getQuestions } from "@/shared/api/catalog";
import { InterviewPrepReader } from "@/features/interview-prep/components/InterviewPrepReader";

export const metadata = {
  title: "Interview question bank",
  description: "Rehearse backend interview questions, check worked examples and retry difficult topics.",
};

export default async function InterviewPrepPage() {
  return <InterviewPrepReader questions={await getQuestions()} />;
}
