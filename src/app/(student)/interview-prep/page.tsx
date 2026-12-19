import { getQuestions } from "@/shared/api/catalog";
import { InterviewPrepReader } from "@/features/interview-prep/components/InterviewPrepReader";

export default async function InterviewPrepPage() {
  return <InterviewPrepReader questions={await getQuestions()} />;
}
