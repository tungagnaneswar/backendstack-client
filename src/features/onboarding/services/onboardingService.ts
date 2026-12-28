import { apiClient } from "@/shared/api/client";

export type ExperienceStage = "student" | "early_dev" | "career_switcher" | "interview_prep";
export type PrimaryTrack = "java" | "databases" | "system-design" | "practice";
export type DailyGoalMinutes = 15 | 30 | 60;

export interface OnboardingData {
  completed: boolean;
  experienceStage: ExperienceStage | null;
  primaryTrack: PrimaryTrack | null;
  preferredPersonalityId: string;
  dailyGoalMinutes: DailyGoalMinutes | null;
  recommendedHref: string;
  completedAt: string | null;
}

export interface SaveOnboardingPayload {
  experienceStage: ExperienceStage;
  primaryTrack: PrimaryTrack;
  preferredPersonalityId: string;
  dailyGoalMinutes: DailyGoalMinutes;
}

export const onboardingService = {
  async getOnboarding(): Promise<OnboardingData> {
    const res = await apiClient.get("/onboarding");
    return res.data?.data ?? res.data;
  },

  async saveOnboarding(payload: SaveOnboardingPayload): Promise<OnboardingData> {
    const res = await apiClient.put("/onboarding", payload);
    return res.data?.data ?? res.data;
  },
};
