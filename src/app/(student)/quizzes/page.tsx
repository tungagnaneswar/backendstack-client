import { AccountTable } from "@/shared/components/AccountTable";

export default function QuizzesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 pt-28">
      <AccountTable title="Quizzes" path="/quizzes" empty="No quizzes have been published yet." />
    </main>
  );
}
