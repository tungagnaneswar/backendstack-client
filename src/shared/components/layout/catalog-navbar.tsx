import { getTracks } from "@/shared/api/catalog";
import { LearningFrame } from "./learning-frame";
import { Navbar } from "./navbar";

export async function CatalogNavbar({ children }: { children?: React.ReactNode }) {
  // Keep login and account controls available even during a catalog outage.
  const tracks = await getTracks().catch(() => []);
  return children ? <LearningFrame tracks={tracks}>{children}</LearningFrame> : <Navbar tracks={tracks} />;
}
