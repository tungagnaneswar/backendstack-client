import { AccountTable } from "@/shared/components/AccountTable";

export default function Page() {
  return <AccountTable title="Last 100 administrative changes" path="/admin/audit" />;
}
