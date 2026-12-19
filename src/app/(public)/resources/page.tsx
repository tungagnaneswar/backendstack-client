import { getResources } from "@/shared/api/catalog";
import type { Metadata } from "next";
import { ResourcesPage } from "@/features/resources/pages/ResourcesPage";

export const metadata: Metadata = {
  title: "Developer Resources",
  description:
    "Curated educational developer resources covering DSA, Java, React, SQL, AI coding tools, cloud hosting, and APIs.",
};

export default async function ResourcesRoute() {
  return <ResourcesPage developerResources={await getResources()} />;
}
