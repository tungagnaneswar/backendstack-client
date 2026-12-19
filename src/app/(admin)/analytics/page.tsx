import Link from "next/link";
import { AccountTable } from "@/shared/components/AccountTable";

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-5 py-12">
      <Link className="font-semibold text-primary" href="/admin">← Admin dashboard</Link>
      <AccountTable title="Platform activity" path="/admin/analytics" />
      <AccountTable title="Latest 50 contact messages" path="/admin/contact" />
    </main>
  );
}
