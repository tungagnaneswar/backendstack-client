import { getJobs } from "@/shared/api/catalog";
import { JobsPage } from "@/features/jobs/pages/JobsPage";

export default async function JobsRoute() {
  return <JobsPage curatedJobs={await getJobs()} />;
}
