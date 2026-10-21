import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback & Suggestions | Gnanadhan",
  description:
    "Share your feedback, report an issue, or request new programming courses on Gnanadhan.",
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
