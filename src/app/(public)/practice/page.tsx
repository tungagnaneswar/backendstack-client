import { getProblems, getTracks } from "@/shared/api/catalog";
import { Practice } from "@/features/practice/Practice";

export const metadata = {
  title: "Practice problems",
  description: "Work through Java, Hibernate, Spring Boot, DSA and SQL problems with examples and hints.",
  alternates: { canonical: "/practice" },
};

export default async function Page() {
  const [problems, tracks] = await Promise.all([getProblems(), getTracks()]);
  return <Practice problems={problems} tracks={tracks} />;
}
