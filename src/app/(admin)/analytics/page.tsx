import { AccountTable } from "@/shared/components/AccountTable";

export default function Page() {
  return <>
    <AccountTable title="Platform activity" path="/admin/analytics" />
    <AccountTable title="Learning activity over 28 days" path="/admin/learning" />
    <p className="text-sm text-muted-foreground">The report counts signed-in readers who opened a lesson for at least five seconds.
      A lesson stays open until the reader marks it complete. Open lessons can include work in progress.</p>
    <AccountTable title="Lessons by unfinished reads" path="/admin/lessons" empty="No lesson visits recorded in this period." />
  </>;
}
