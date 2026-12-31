import { getCourses, getProblems } from "@/shared/api/catalog";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";

export const metadata = { title: "My learning" };

export default async function Page() {
  const [{ available }, problems] = await Promise.all([getCourses(), getProblems().catch(() => null)]);
  return <DashboardPage tracks={available} problems={problems} />;
}
