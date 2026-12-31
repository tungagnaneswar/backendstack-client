import {
  BookOpen, Boxes, Bug, CodeXml, FolderGit2, Coffee, Compass, Database, GraduationCap,
  Route, Layers, LayoutDashboard, Leaf, ListChecks, Mic, Network, Newspaper,
  Tickets, UserRound, type LucideIcon,
} from "lucide-react";
import type { PracticeTrack } from "@/features/practice/catalog";

export type NavigationItem = { href: string; label: string; icon: LucideIcon };

export const destinations = {
  dashboard: { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  roadmap: { href: "/roadmap", label: "Roadmap", icon: Route },
  courses: { href: "/courses", label: "Courses", icon: GraduationCap },
  project: { href: "/project", label: "Reservation API", icon: FolderGit2 },
  debugging: { href: "/debugging", label: "Debugging lab", icon: Bug },
  practice: { href: "/practice", label: "Practice", icon: CodeXml },
  interviews: { href: "/interview-prep", label: "Interview prep", icon: Mic },
  quizzes: { href: "/quizzes", label: "Quizzes", icon: ListChecks },
  articles: { href: "/articles", label: "Articles", icon: Newspaper },
  resources: { href: "/resources", label: "Resources", icon: Compass },
  pricing: { href: "/pricing", label: "Pricing", icon: Tickets },
  profile: { href: "/profile", label: "My profile", icon: UserRound },
} satisfies Record<string, NavigationItem>;

export const interviewLinks = [
  { href: destinations.interviews.href, label: "Question bank", icon: BookOpen,
    description: "Review questions and answers" },
  { href: "/interview-prep/voice", label: "AI voice interview", icon: Mic,
    description: "Practise answering out loud", illustration: "/images/interview-coach.webp" },
];

export const allProblems = { ...destinations.practice, label: "All problems", icon: Layers };

const trackIcons: Record<string, LucideIcon> = {
  java: Coffee, hibernate: Boxes, "spring-boot": Leaf, dsa: Network, sql: Database,
};

export function practiceLinks(tracks: PracticeTrack[]): NavigationItem[] {
  return [...tracks.map(({ slug, label }) => ({
    href: "/practice/" + slug, label, icon: trackIcons[slug] ?? Layers,
  })), destinations.project, destinations.debugging];
}

export function currentSection(path: string) {
  const root = "/" + path.split("/")[1];
  if (root === "/blog") return destinations.articles;
  return Object.values(destinations).find(item => item.href === root);
}
