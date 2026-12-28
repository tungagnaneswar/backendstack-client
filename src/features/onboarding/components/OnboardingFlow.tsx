"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Compass,
  Loader2,
  Mic,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { Button, buttonVariants } from "@/shared/ui/button";
import {
  FALLBACK_PERSONALITIES,
  type InterviewerPersonality,
  voiceInterviewService,
} from "@/features/interview-prep/services/voiceInterviewService";
import {
  isSpeechSynthesisSupported,
  previewPersonalityVoice,
  stopBrowserSpeech,
} from "@/features/interview-prep/services/voiceSpeechEngine";
import { OrbParticleCanvas } from "./OrbParticleCanvas";
import {
  onboardingService,
  type DailyGoalMinutes,
  type ExperienceStage,
  type OnboardingData,
  type PrimaryTrack,
} from "../services/onboardingService";
import {
  PACE_OPTIONS,
  QUESTION_STEPS,
  STAGE_OPTIONS,
  TRACK_OPTIONS,
  getStageOption,
  getTrackOption,
  parseOnboardingStep,
  type OnboardingStep,
  type OrbShape,
} from "../types";

export function OnboardingFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = parseOnboardingStep(searchParams.get("step"));
  const { user, isAuthenticated, isLoading: authLoading, refreshUser } = useAuth();

  const [stage, setStage] = useState<ExperienceStage | null>(null);
  const [track, setTrack] = useState<PrimaryTrack | null>(null);
  const [personalityId, setPersonalityId] = useState<string | null>(null);
  const [pace, setPace] = useState<DailyGoalMinutes | null>(null);

  const [personalities, setPersonalities] =
    useState<InterviewerPersonality[]>(FALLBACK_PERSONALITIES);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [hoveredOrb, setHoveredOrb] = useState<OrbShape | null>(null);

  const [isHydrated, setIsHydrated] = useState(false);
  const [savedRecord, setSavedRecord] = useState<OnboardingData | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const userInteractedRef = useRef(false);

  const firstName = user?.name?.trim().split(/\s+/)[0] || "Engineer";

  // Load AI interviewer personality catalog + existing saved onboarding choices
  useEffect(() => {
    let active = true;

    voiceInterviewService
      .getPersonalities()
      .then((catalog) => {
        if (!active || !catalog.personalities?.length) return;
        setPersonalities(catalog.personalities);
      })
      .catch(() => {});

    if (authLoading) {
      return () => {
        active = false;
      };
    }

    if (!isAuthenticated) {
      router.replace("/login?redirect=/onboarding");
      return () => {
        active = false;
      };
    }

    onboardingService
      .getOnboarding()
      .then((data) => {
        if (!active) return;
        if (data.completed) {
          setSavedRecord(data);
          if (!userInteractedRef.current) {
            setStage(data.experienceStage);
            setTrack(data.primaryTrack);
            setPersonalityId(data.preferredPersonalityId);
            setPace(data.dailyGoalMinutes);
          }
        }
        setIsHydrated(true);
      })
      .catch(() => {
        if (active) setIsHydrated(true);
      });

    return () => {
      active = false;
    };
  }, [authLoading, isAuthenticated, router]);

  // Prevent landing directly on guide before completion
  useEffect(() => {
    if (isHydrated && step === "guide" && !savedRecord?.completed) {
      router.replace("/onboarding/steps/orb?step=stage");
    }
  }, [isHydrated, step, savedRecord, router]);

  // Stop any preview audio when leaving the personality screen or unmounting
  useEffect(() => {
    if (step !== "personality") {
      stopBrowserSpeech();
    }
    return () => {
      stopBrowserSpeech();
    };
  }, [step]);

  const navigateStep = (next: OnboardingStep) => {
    setSaveError(null);
    router.push(`/onboarding/steps/orb?step=${next}`);
  };

  const handleTogglePreview = (p: InterviewerPersonality, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSpeechSynthesisSupported()) return;
    if (previewingId === p.id) {
      stopBrowserSpeech();
      setPreviewingId(null);
      return;
    }
    previewPersonalityVoice(p, {
      onStart: () => setPreviewingId(p.id),
      onEnd: () => setPreviewingId((prev) => (prev === p.id ? null : prev)),
    });
  };

  const handleCompleteOnboarding = async () => {
    if (!stage || !track || !personalityId || !pace || isSaving) return;
    setSaveError(null);
    setIsSaving(true);
    try {
      const saved = await onboardingService.saveOnboarding({
        experienceStage: stage,
        primaryTrack: track,
        preferredPersonalityId: personalityId,
        dailyGoalMinutes: pace,
      });
      setSavedRecord(saved);
      await refreshUser();
      navigateStep("guide");
    } catch {
      setSaveError("Could not save your preferences right now. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const activeTrack = useMemo(
    () => getTrackOption(track ?? savedRecord?.primaryTrack ?? "java"),
    [track, savedRecord]
  );

  const activeStage = useMemo(
    () => getStageOption(stage ?? savedRecord?.experienceStage ?? undefined),
    [stage, savedRecord]
  );

  const activePersonality = useMemo(
    () =>
      personalities.find((p) => p.id === (personalityId ?? savedRecord?.preferredPersonalityId)) ??
      personalities.find((p) => p.isDefault) ??
      personalities[0],
    [personalities, personalityId, savedRecord]
  );

  const orbShape: OrbShape = useMemo(() => {
    if (hoveredOrb) return hoveredOrb;
    if (step === "stage") return "nebula";
    if (step === "track" || step === "guide") return activeTrack.orbShape;
    if (step === "personality") return "wave";
    return "springHex";
  }, [hoveredOrb, step, activeTrack.orbShape]);

  const questionIndex = QUESTION_STEPS.indexOf(step);
  const progressPercent =
    step === "guide" ? 100 : Math.round(((questionIndex + 1) / QUESTION_STEPS.length) * 100);

  if (authLoading || (!isAuthenticated && !isHydrated)) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background text-muted-foreground text-sm">
        <Loader2 className="mr-2 size-4 animate-spin text-primary" />
        Loading your setup...
      </div>
    );
  }

  return (
    <div className="relative min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex flex-col bg-background text-foreground">
      {/* Subtle top-ambient tint matching light/adaptive home design */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-primary/[0.06] via-primary/[0.02] to-transparent"
      />

      {/* Top Navigation & Progress Header */}
      <header className="relative z-10 shrink-0 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Wordmark />
            <span className="hidden rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              {step === "guide"
                ? "Setup Complete"
                : `Step ${questionIndex + 1} of ${QUESTION_STEPS.length}`}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden w-36 items-center gap-2 sm:flex" aria-label={`Progress ${progressPercent}%`}>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {progressPercent}%
              </span>
            </div>

            {savedRecord?.completed && (
              <Link
                href="/dashboard"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Single-Screen Workspace */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-5 sm:px-8 lg:py-6">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left Focused Column — Exactly One Question at a Time */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === "stage" && (
                <motion.section
                  key="stage"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  aria-labelledby="onboarding-stage-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Sparkles className="size-3.5" />
                      Welcome, {firstName} · Required 1 of 4
                    </p>
                    <h1
                      id="onboarding-stage-heading"
                      className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      Where are you in your backend journey?
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      This tunes chapter difficulty and practice prompts to match your background.
                    </p>
                  </div>

                  <div role="radiogroup" aria-label="Experience stage" className="grid gap-2.5 sm:grid-cols-2">
                    {STAGE_OPTIONS.map((opt) => {
                      const selected = stage === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            userInteractedRef.current = true;
                            setStage(opt.id);
                          }}
                          className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/[0.06] ring-2 ring-primary/20 shadow-xs"
                              : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[15px] font-semibold leading-snug text-foreground">
                              {opt.label}
                            </span>
                            <span
                              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                                selected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-muted-foreground/30 bg-background"
                              }`}
                            >
                              {selected && <Check className="size-3" />}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            {opt.description}
                          </p>
                          <p className="mt-2.5 text-[11px] font-medium text-primary/90">
                            {opt.hint}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-muted-foreground">
                      {stage ? "Selection saved — continue when ready" : "Select one option to continue"}
                    </span>
                    <Button
                      size="lg"
                      disabled={!stage}
                      onClick={() => navigateStep("track")}
                      className="rounded-xl px-6"
                    >
                      Continue <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  </div>
                </motion.section>
              )}

              {step === "track" && (
                <motion.section
                  key="track"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  aria-labelledby="onboarding-track-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Compass className="size-3.5" />
                      Required 2 of 4
                    </p>
                    <h1
                      id="onboarding-track-heading"
                      className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      Which track do you want to focus on first?
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Your dashboard highlights this track immediately—all other courses remain open anytime.
                    </p>
                  </div>

                  <div role="radiogroup" aria-label="Starting focus track" className="grid gap-2.5 sm:grid-cols-2">
                    {TRACK_OPTIONS.map((opt) => {
                      const selected = track === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onMouseEnter={() => setHoveredOrb(opt.orbShape)}
                          onMouseLeave={() => setHoveredOrb(null)}
                          onClick={() => {
                            userInteractedRef.current = true;
                            setTrack(opt.id);
                          }}
                          className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/[0.06] ring-2 ring-primary/20 shadow-xs"
                              : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[15px] font-semibold leading-snug text-foreground">
                                {opt.title}
                              </span>
                              {opt.badge && (
                                <span className="ml-2 inline-flex rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                  {opt.badge}
                                </span>
                              )}
                            </div>
                            <span
                              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                                selected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-muted-foreground/30 bg-background"
                              }`}
                            >
                              {selected && <Check className="size-3" />}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            {opt.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      variant="ghost"
                      onClick={() => navigateStep("stage")}
                      className="rounded-xl text-muted-foreground"
                    >
                      <ArrowLeft className="mr-1.5 size-4" /> Back
                    </Button>
                    <Button
                      size="lg"
                      disabled={!track}
                      onClick={() => navigateStep("personality")}
                      className="rounded-xl px-6"
                    >
                      Continue <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  </div>
                </motion.section>
              )}

              {step === "personality" && (
                <motion.section
                  key="personality"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  aria-labelledby="onboarding-personality-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Mic className="size-3.5" />
                      Required 3 of 4
                    </p>
                    <h1
                      id="onboarding-personality-heading"
                      className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      Pick your default AI interviewer style
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Pre-selected in Voice AI Studio—evaluation scoring stays strictly fair across styles.
                    </p>
                  </div>

                  <div role="radiogroup" aria-label="AI interviewer personality" className="grid gap-2.5 sm:grid-cols-2">
                    {personalities.map((p) => {
                      const selected = personalityId === p.id;
                      const previewing = previewingId === p.id;
                      return (
                        <div
                          key={p.id}
                          role="radio"
                          aria-checked={selected}
                          tabIndex={0}
                          onClick={() => {
                            userInteractedRef.current = true;
                            setPersonalityId(p.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              userInteractedRef.current = true;
                              setPersonalityId(p.id);
                            }
                          }}
                          className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/[0.06] ring-2 ring-primary/20 shadow-xs"
                              : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[14px] font-semibold text-foreground">
                                  {p.name}
                                </span>
                                {p.isDefault && (
                                  <span className="rounded-full bg-primary/12 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                    Recommended
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                                {p.description}
                              </p>
                            </div>
                            <span
                              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                                selected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-muted-foreground/30 bg-background"
                              }`}
                            >
                              {selected && <Check className="size-3" />}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2 pt-1.5 border-t border-border/60">
                            <span className="text-[11px] font-medium text-muted-foreground truncate">
                              {p.speakingSpeedLabel} · {p.formalityLevel}
                            </span>
                            {isSpeechSynthesisSupported() && (
                              <button
                                type="button"
                                onClick={(e) => handleTogglePreview(p, e)}
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-background px-2 py-1 text-[11px] font-semibold text-foreground hover:border-primary/40 hover:text-primary"
                              >
                                {previewing ? (
                                  <>
                                    <VolumeX className="size-3 text-primary" /> Stop
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="size-3 text-primary" /> Preview
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      variant="ghost"
                      onClick={() => navigateStep("track")}
                      className="rounded-xl text-muted-foreground"
                    >
                      <ArrowLeft className="mr-1.5 size-4" /> Back
                    </Button>
                    <Button
                      size="lg"
                      disabled={!personalityId}
                      onClick={() => navigateStep("pace")}
                      className="rounded-xl px-6"
                    >
                      Continue <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  </div>
                </motion.section>
              )}

              {step === "pace" && (
                <motion.section
                  key="pace"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  aria-labelledby="onboarding-pace-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Clock3 className="size-3.5" />
                      Required 4 of 4 · Final Question
                    </p>
                    <h1
                      id="onboarding-pace-heading"
                      className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      How much time can you commit each day?
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Sets your daily study goal on the dashboard—steady habits beat cramming.
                    </p>
                  </div>

                  <div role="radiogroup" aria-label="Daily learning goal" className="grid gap-2.5">
                    {PACE_OPTIONS.map((opt) => {
                      const selected = pace === opt.minutes;
                      return (
                        <button
                          key={opt.minutes}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            userInteractedRef.current = true;
                            setPace(opt.minutes);
                          }}
                          className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/[0.06] ring-2 ring-primary/20 shadow-xs"
                              : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[15px] font-semibold text-foreground">
                                {opt.title}
                              </span>
                              {opt.badge && (
                                <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                                  {opt.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">{opt.description}</p>
                          </div>
                          <span
                            className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                              selected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-muted-foreground/30 bg-background"
                            }`}
                          >
                            {selected && <Check className="size-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {saveError && (
                    <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2 text-xs font-medium text-destructive">
                      {saveError}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <Button
                      variant="ghost"
                      disabled={isSaving}
                      onClick={() => navigateStep("personality")}
                      className="rounded-xl text-muted-foreground"
                    >
                      <ArrowLeft className="mr-1.5 size-4" /> Back
                    </Button>
                    <Button
                      size="lg"
                      disabled={!pace || isSaving}
                      onClick={handleCompleteOnboarding}
                      className="rounded-xl px-6"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 size-4 animate-spin" />
                          Saving setup...
                        </>
                      ) : (
                        <>
                          Finish & unlock guide <ArrowRight className="ml-1.5 size-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.section>
              )}

              {step === "guide" && (
                <motion.section
                  key="guide"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  aria-labelledby="onboarding-guide-heading"
                  className="space-y-4"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="size-3.5" />
                      Workspace Personalized
                    </p>
                    <h1
                      id="onboarding-guide-heading"
                      className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      Your BackendStack guide, {firstName}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Tailored for <span className="font-semibold text-foreground">{activeStage?.label ?? "Backend Learning"}</span> at{" "}
                      <span className="font-semibold text-foreground">{pace ?? savedRecord?.dailyGoalMinutes ?? 30} min/day</span>.
                    </p>
                  </div>

                  {/* Quick Workspace Guide Cards */}
                  <div className="grid gap-2.5">
                    <Link
                      href={savedRecord?.recommendedHref || activeTrack.startHref}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-primary/40 bg-primary/[0.05] p-3.5 transition-all hover:border-primary hover:bg-primary/[0.09]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                          <BookOpen className="size-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-foreground">
                              1. Start Your Recommended Track
                            </span>
                            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                              {activeTrack.title}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Structured chapters with real examples—your progress syncs cleanly to your account.
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <Link
                      href={activeTrack.practiceHref}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-3.5 transition-all hover:border-primary/40 hover:bg-muted/40"
                    >
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted text-foreground">
                          <Terminal className="size-4" />
                        </span>
                        <div>
                          <span className="text-sm font-semibold text-foreground">
                            2. Practice in the Browser Lab
                          </span>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Run real Java code and PostgreSQL SQL queries right inside your browser with instant feedback.
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>

                    <Link
                      href="/interview-prep/voice"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-3.5 transition-all hover:border-primary/40 hover:bg-muted/40"
                    >
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted text-foreground">
                          <Mic className="size-4" />
                        </span>
                        <div>
                          <span className="text-sm font-semibold text-foreground">
                            3. Rehearse with {activePersonality?.name}
                          </span>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Voice AI Studio is pre-configured with your chosen interviewer style and independent rubric scoring.
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigateStep("stage")}
                      className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Adjust preferences
                    </button>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href="/dashboard"
                        className={buttonVariants({ variant: "outline", className: "rounded-xl" })}
                      >
                        Go to Dashboard
                      </Link>
                      <Link
                        href={savedRecord?.recommendedHref || activeTrack.startHref}
                        className={buttonVariants({ size: "lg", className: "rounded-xl px-6" })}
                      >
                        Begin First Lesson <ArrowRight className="ml-1.5 size-4" />
                      </Link>
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Right Companion Visual Column */}
          <aside className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center lg:justify-center">
            <div className="relative flex w-full max-w-[380px] flex-col items-center rounded-3xl border border-border/80 bg-card/75 p-5 shadow-sm backdrop-blur-md">
              <div className="h-[290px] w-full">
                <OrbParticleCanvas shape={orbShape} appearance="adaptive" />
              </div>

              <div className="mt-2 w-full rounded-2xl border border-border/70 bg-muted/40 px-4 py-3 text-center">
                <p className="text-xs font-semibold text-foreground">
                  {step === "stage" && "Step 1 · Tailored Learning Depth"}
                  {step === "track" && `Focus · ${activeTrack.title}`}
                  {step === "personality" &&
                    `Voice · ${activePersonality?.name ?? "Friendly & Conversational"}`}
                  {step === "pace" &&
                    (pace ? `Daily Target · ${pace} min / day` : "Step 4 · Choose Your Daily Rhythm")}
                  {step === "guide" && `${activeTrack.title} · ${pace ?? 30} min / day`}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Drag to rotate · Preferences update live in your profile
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
