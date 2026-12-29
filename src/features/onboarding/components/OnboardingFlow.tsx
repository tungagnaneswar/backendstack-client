"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, ArrowRightLeft, Braces, BriefcaseBusiness, Check,
  Coffee, Database, GraduationCap, Mic, Network,
} from "lucide-react";
import { ThemeButton } from "@/features/auth/Fields";
import { Wordmark } from "@/shared/components/layout/wordmark";
import { useAuth } from "@/shared/context/AuthContext";
import {
  FALLBACK_PERSONALITIES, voiceInterviewService, type InterviewerPersonality,
} from "@/features/interview-prep/services/voiceInterviewService";
import { onboardingService, type OnboardingData } from "../services/onboardingService";
import { PACE_OPTIONS, STAGE_OPTIONS, TRACK_OPTIONS, setupDestination } from "../types";
import { CoachPreview, styleNames } from "./CoachPreview";
import styles from "./setup.module.css";

const stageIcons = { student: GraduationCap, early_dev: BriefcaseBusiness, career_switcher: ArrowRightLeft, interview_prep: Mic };
const trackIcons = { java: Coffee, databases: Database, "system-design": Network, practice: Braces };

export function OnboardingFlow() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (isLoading) return;
    if (!user) router.replace("/login?redirect=/onboarding");
    else if (user.role !== "user") router.replace(user.role === "admin" ? "/admin" : "/superadmin");
  }, [isLoading, router, user]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Wordmark />
        <div>
          <ThemeButton />
          {user && <button type="button" onClick={logout}>Sign out</button>}
        </div>
      </header>
      <main className={styles.main}>
        {user?.role === "user" && <LoadSetup key={user.id} firstName={user.name.trim().split(/\s+/)[0]} />}
      </main>
    </div>
  );
}

function LoadSetup({ firstName }: { firstName: string }) {
  const [data, setData] = useState<OnboardingData | null>(null);
  const [voices, setVoices] = useState<InterviewerPersonality[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    onboardingService.getOnboarding().then((result) => {
      if (!active) return;
      if (typeof result?.completed === "boolean") setData(result);
      else setFailed(true);
    }).catch(() => { if (active) setFailed(true); });
    voiceInterviewService.getPersonalities().then(({ personalities }) => {
      if (active) setVoices(personalities?.length ? personalities : []);
    }).catch(() => { if (active) setVoices([]); });
    return () => { active = false; };
  }, [attempt]);

  if (failed) return (
    <div className={styles.status}>
      <p role="alert">We couldn’t load your preferences. Check your connection and try again.</p>
      <button className={styles.primary} onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button>
    </div>
  );
  if (!data) return <p role="status">Loading your setup…</p>;
  return <SetupForm initial={data} voices={voices} firstName={firstName} />;
}

function SetupForm({ initial, voices, firstName }: {
  initial: OnboardingData;
  voices: InterviewerPersonality[] | null;
  firstName: string;
}) {
  const router = useRouter();
  const { user, markOnboardingComplete } = useAuth();
  const [stage, setStage] = useState(initial.experienceStage);
  const [minutes, setMinutes] = useState(initial.dailyGoalMinutes);
  const [track, setTrack] = useState(initial.primaryTrack);
  const [style, setStyle] = useState(initial.preferredPersonalityId);
  const [interview, setInterview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const focusAfterChange = useRef(false);
  const editing = initial.completed;
  const choices = voices?.length ? voices : FALLBACK_PERSONALITIES;
  const selected = choices.find((p) => p.id === style);
  const savedStyle = initial.preferredPersonalityId;
  const showSaved = editing && !voices?.length && !choices.some((p) => p.id === savedStyle);
  const personality = showSaved && style === savedStyle ? undefined : selected ?? choices[0];
  const personalityId = personality?.id ?? style;

  useEffect(() => {
    if (focusAfterChange.current) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [interview]);

  function changeStep(next: boolean) {
    focusAfterChange.current = true;
    setError("");
    setInterview(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !stage || !minutes || saving) return;
    if (!interview) return changeStep(true);
    if (!track || !personalityId) return;
    setSaving(true);
    setError("");
    try {
      const saved = await onboardingService.saveOnboarding({
        experienceStage: stage, dailyGoalMinutes: minutes, primaryTrack: track,
        preferredPersonalityId: personalityId,
      });
      if (!saved?.completed) throw new Error("Incomplete setup");
      markOnboardingComplete(user.id);
      router.replace(setupDestination(stage, track, editing));
    } catch {
      setSaving(false);
      setError("We couldn’t save your setup. Your choices are still here. Please try again.");
    }
  }

  const action = editing ? "Save changes" : stage === "interview_prep" ? "Open interview lobby" : "Start learning";

  return (
    <form className={styles.setup} onSubmit={submit}>
      <div className={styles.intro}>
        <div className={styles.progress}>
          <span>{editing ? "Edit preferences" : "Quick setup"}</span>
          <span>Step {interview ? 2 : 1} of 2</span>
        </div>
        <div className={styles.meter} aria-hidden="true"><i /><i data-active={interview} /></div>
        <h1 tabIndex={-1} ref={heading}>
          {interview ? <>Meet your <em>interviewer</em></> : <>What brings you <em>here?</em></>}
        </h1>
        <p>{interview ? "Choose a starting topic and how you want the AI to ask questions." :
          "Choose what fits today. You can make changes in your profile."}</p>
      </div>

      <fieldset className={styles.questions} disabled={saving} key={String(interview)}>
        <legend className="sr-only">{interview ? "Interview preferences" : "Learning preferences"}</legend>
        {interview ? <>
          <fieldset>
            <legend>Starting topic</legend>
            <div className={styles.grid}>
              {TRACK_OPTIONS.map(({ id, title }) => {
                const Icon = trackIcons[id];
                return (
                  <label key={id}>
                    <input required type="radio" name="topic" value={id} checked={track === id} onChange={() => setTrack(id)} />
                    <Icon aria-hidden size={20} />{title}
                  </label>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>Interviewer style</legend>
            <div className={styles.grid}>
              {showSaved && <label>
                <input type="radio" name="style" value={savedStyle} checked={style === savedStyle} onChange={() => setStyle(savedStyle)} />
                {styleNames[savedStyle]?.name ?? "Saved style"}<i aria-hidden><Check size={13} strokeWidth={3} /></i>
              </label>}
              {choices.map((p) => (
                <label key={p.id}>
                  <input required type="radio" name="style" value={p.id} checked={personalityId === p.id} onChange={() => setStyle(p.id)} />
                  <span>{styleNames[p.id]?.name ?? p.name}
                    <small>{styleNames[p.id]?.description ?? p.tagline}</small>
                  </span>
                  <i aria-hidden><Check size={13} strokeWidth={3} /></i>
                </label>
              ))}
            </div>
            {voices === null && <p className={styles.note} role="status">Loading more styles…</p>}
            {voices?.length === 0 && <p className={styles.note}>Some styles are offline. You can change yours later.</p>}
          </fieldset>
        </> : <>
          <fieldset>
            <legend>Which describes you best?</legend>
            <div className={styles.grid}>
              {STAGE_OPTIONS.map(({ id, label, description }) => {
                const Icon = stageIcons[id];
                return (
                  <label key={id}>
                    <input type="radio" name="stage" required value={id} checked={stage === id} onChange={() => setStage(id)} />
                    <b aria-hidden><Icon size={21} /></b>
                    <span>{label}<small>{description}</small></span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>How much time each day?</legend>
            <div className={styles.pace}>
              {PACE_OPTIONS.map((m) => (
                <label key={m}>
                  <input required type="radio" name="minutes" value={m} checked={minutes === m} onChange={() => setMinutes(m)} />
                  {m} min
                </label>
              ))}
            </div>
          </fieldset>
        </>}
      </fieldset>

      <CoachPreview firstName={firstName} minutes={minutes} interview={interview}
        track={track} personality={personality} saving={saving} />

      <div className={styles.footer}>
        {error && <p role="alert">{error}</p>}
        <div>
          {interview ? <button type="button" disabled={saving} onClick={() => changeStep(false)}>
            <ArrowLeft size={17} /> Back
          </button> : editing && <Link href="/dashboard">Cancel</Link>}
          <button type="submit" className={styles.primary} disabled={saving}>
            {saving ? "Saving…" : interview ? action : "Continue"}<ArrowRight size={18} />
          </button>
        </div>
      </div>
    </form>
  );
}
