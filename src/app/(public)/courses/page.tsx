import { CoursesPage } from "@/features/courses/pages/CoursesPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses | Gnanadhan",
  description:
    "Browse structured courses from fundamentals to advanced topics. Learn with clear explanations and hands-on paths.",
};

export default function Page() {
  return <CoursesPage />;
}
