import type { Metadata } from "next";
import { getCourses } from "@/shared/api/catalog";
import { CoursesPage } from "@/features/courses/pages/CoursesPage";

export const metadata: Metadata = {
  title: "Courses",
  alternates: { canonical: "/courses" },
  description: "Study Java, SQL and system design with free, self-paced lessons.",
};

export default async function Page() {
  const { available: availableTracks } = await getCourses();
  return <CoursesPage courses={availableTracks} />;
}
