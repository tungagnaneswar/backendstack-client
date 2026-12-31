import type { Metadata } from "next";
import { getCourses } from "@/shared/api/catalog";
import { lessonNames } from "@/features/roadmap/guide";
import { Roadmap } from "@/features/roadmap/Roadmap";

export const metadata: Metadata = {
  title: "Java backend roadmap | Spring Boot, AI and interview prep",
  description: "Follow a visual Java learning path with working examples, a reservation API project, applied AI tasks and mock interviews.",
  alternates: { canonical: "/roadmap" },
};

export default async function Page() {
  const { available } = await getCourses();
  return <Roadmap lessons={lessonNames(available)} />;
}
