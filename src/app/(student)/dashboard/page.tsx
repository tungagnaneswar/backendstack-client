import { getCourses } from "@/shared/api/catalog";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";

export default async function Page() {
  const { available: availableTracks } = await getCourses();
  return <DashboardPage tracks={availableTracks} />;
}
