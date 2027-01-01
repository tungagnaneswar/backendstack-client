import { ContentLibrary } from "@/features/admin/ContentLibrary";
import { Suspense } from "react";

export default function Page() {
  return <Suspense fallback={<p role="status">Loading library…</p>}><ContentLibrary /></Suspense>;
}
