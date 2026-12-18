export type ResourceCategory =
  | "DSA & Roadmaps"
  | "Java & Backend"
  | "Frontend & UI"
  | "SQL & Databases"
  | "AI & Coding Tools"
  | "Cloud & Hosting"
  | "APIs & DevTools"
  | "Auth, Email & Payments";

export interface DeveloperResource {
  id: string;
  title: string;
  url: string;
  category: ResourceCategory;
  description: string;
  tags: string[];
  pricing: "Free" | "Freemium" | "Open Source";
}
