"use client";

import { passwordHint, passwordIssue } from "@/features/auth/validation";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button, buttonVariants } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import {
  User, Mail, Phone, BookOpen, Settings, Bell, Shield,
  Award, Calendar, GraduationCap, MessageSquare,
  ArrowLeft, Check, X, Eye, EyeOff, Sparkles, ChevronRight,
  TrendingUp, Zap, BookOpenCheck, Compass, Clock3, Mic
} from "lucide-react";

import { isAxiosError } from "axios";
import { useAuth } from "@/shared/context/AuthContext";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";
import { ImportGuestWork } from "@/shared/components/ImportGuestWork";
import { useProgress } from "@/shared/hooks/useProgress";
import { profileService } from "@/shared/services/profileService";
import { onboardingService, type OnboardingData } from "@/features/onboarding/services/onboardingService";
import { getStageOption, getTrackOption } from "@/features/onboarding/types";
import { useTheme } from "@/shared/context/ThemeContext";

/* ───── Toggle Switch ───── */
function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        enabled ? "bg-primary" : "bg-muted"
      }`}
    >
      <span
        className={`pointer-events-none block h-5 w-5 rounded-full bg-white dark:bg-card-foreground shadow-sm ring-0 transition-transform duration-200 ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/* ───── Stat Card ───── */
function StatCard({ 
  value, 
  label, 
  icon: Icon, 
  accent = "text-primary bg-primary/10" 
}: { 
  value: string; 
  label: string; 
  icon: React.ElementType;
  accent?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="relative rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs hover:border-primary/40 transition-all duration-200 overflow-hidden group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-xl ${accent}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">{value}</p>
      <p className="text-[12px] sm:text-[13px] text-muted-foreground font-medium mt-1">{label}</p>
    </motion.div>
  );
}

/* ───── Tab Button ───── */
function TabBtn({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: React.ElementType; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 text-[14px] rounded-xl transition-all duration-150 whitespace-nowrap ${
        active
          ? "bg-primary text-primary-foreground shadow-xs font-semibold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted font-medium"
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      {label}
    </button>
  );
}

/* ───── Field ───── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[13px] font-semibold text-foreground/85 tracking-tight">{label}</label>
      {children}
    </div>
  );
}

/* ───── Preference Row ───── */
function PrefRow({ icon: Icon, title, desc, enabled, onChange }: {
  icon: React.ElementType; title: string; desc: string; enabled: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:bg-muted/40 transition-colors group">
      <div className="flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors">
          <Icon className="w-4.5 h-4.5" />
        </div>
        <div>
          <h4 className="text-[14px] font-semibold text-foreground">{title}</h4>
          <p className="text-[12px] text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
        </div>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  );
}

/* ═══════ MAIN PROFILE PAGE ═══════ */
export default function ProfilePage() {
  const { progress, isLoaded } = useProgress();
  const { store, data } = useLearning();
  const { user, logout, refreshUser } = useAuth();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [avatar, setAvatar] = useState<string>();
  const courses = new Set(progress.completedLessons.map(key => key.split("/")[0])).size;
  const stat = (n: number) => isLoaded ? String(n) : "…";
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("personal");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState({ current: false, new_: false, confirm: false });
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form state
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    email: "", phone: "",
    bio: "",
  });

  // Preference toggles
  const [prefs, setPrefs] = useState({
    autoPlay: true, codeExplain: true, darkMode: false, compactView: false,
  });

  // Notification toggles
  const [notifs, setNotifs] = useState({
    courseUpdates: true, discussions: false, achievements: true, weeklyDigest: true,
  });

  // Password state
  const [passwords, setPasswords] = useState({ current: "", new_: "", confirm: "" });
  const [onboarding, setOnboarding] = useState<OnboardingData | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [data, onboardingData] = await Promise.all([
          profileService.getProfile(),
          onboardingService.getOnboarding().catch(() => null),
        ]);
        if (data) {
          setForm({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            email: data.email || "",
            phone: data.phone || "",
            bio: data.bio || "",
          });
          setAvatar(data.avatar_url);
          if (data.preferences) setPrefs(data.preferences);
          if (data.notifications) setNotifs(data.notifications);
        }
        if (onboardingData?.completed) {
          setOnboarding(onboardingData);
        }
      } catch {
        setNotice("Could not read your profile. Reload before editing.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  async function changePassword() {
    if (!store.account || busy) return;
    const issue = passwordIssue(passwords.new_);
    if (issue) { setNotice(issue); return; }
    setBusy(true);
    setNotice("");
    try {
      await accountRequest(store.account, "/password", "PUT", { current: passwords.current, replacement: passwords.new_ });
      setPasswords({ current: "", new_: "", confirm: "" });
      await logout();
    } catch (error) {
      setNotice(isAxiosError(error) && error.response?.data?.error || "Password update failed.");
    } finally {
      setBusy(false);
    }
  }

  const handleSave = async () => {
    if (busy || isLoading) return;
    setBusy(true);
    setNotice("");
    try {
      await profileService.updateProfile({
        ...(activeTab === "personal" ? form : {}),
        preferences: {
          ...prefs,
          darkMode: theme === "dark",
        },
        notifications: notifs
      });
      setIsEditing(false);
      if (activeTab === "personal") await refreshUser();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch {
      setNotice("Could not save your profile. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "preferences", label: "Preferences", icon: Settings },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const inputClass = (editing: boolean) =>
    `h-11 rounded-xl text-[14px] transition-all ${
      editing
        ? "bg-background border border-primary/50 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-xs"
        : "bg-muted/40 border border-border text-foreground font-medium cursor-default selection:bg-transparent"
    }`;

  return (
    <div className="min-h-screen bg-background text-foreground relative pt-24 pb-16">
      {/* Subtle grid pattern matching brand design system */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.48_0.13_175_/_0.085)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.48_0.13_175_/_0.085)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_20%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top bar: Go Back + Success toast */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-all duration-150 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Go Back
          </button>

          <AnimatePresence>
            {saveSuccess && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-[13px] font-semibold"
              >
                <Check className="w-4 h-4" />
                Changes saved successfully!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {notice && <p className="mb-4 rounded-lg border p-3" role="alert">{notice}</p>}
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 z-10 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
            >
              {/* Green, White, and Blue Banner */}
              <div className="h-32 w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 dark:from-neutral-700 dark:via-neutral-800 dark:to-neutral-900 relative overflow-hidden">
                {/* Luminous soft white radial shine */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 75% 30%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.12) 40%, transparent 70%)'
                  }}
                />
                {/* Subtle white grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:1.75rem_1.75rem] pointer-events-none opacity-70" />
                {/* Soft glowing ambient orbs */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-emerald-400/25 rounded-full blur-xl pointer-events-none" />
              </div>

              <div className="pb-6 flex flex-col items-center text-center px-6 relative">
                {/* 1:1 Circular Avatar (Rigidly sized to avoid flex-shrink deformation) */}
                <div className="relative group -mt-14 mb-4 shrink-0">
                  <div className="size-24 rounded-full ring-4 ring-card shadow-lg bg-card overflow-hidden shrink-0 aspect-square flex items-center justify-center">
                    <Avatar className="size-full aspect-square">
                      {avatar && <AvatarImage src={avatar} alt="Profile" className="size-full rounded-full object-cover" />}
                      <AvatarFallback className="text-2xl bg-primary text-primary-foreground font-bold size-full flex items-center justify-center">
                        {form.firstName ? form.firstName.charAt(0) : form.email.charAt(0).toUpperCase()}{form.lastName ? form.lastName.charAt(0) : ""}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <h1 className="text-xl font-bold tracking-tight text-foreground">
                  {form.firstName || form.lastName ? `${form.firstName} ${form.lastName}`.trim() : "Student Account"}
                </h1>
                <p className="text-[13px] text-muted-foreground flex items-center justify-center gap-1.5 mt-1 font-medium">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  {user?.role === "admin" || user?.role === "superadmin" ? "Administrator" : "Learner"}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mt-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[12px] font-semibold text-primary">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" /> BackendStack
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Active
                  </span>
                </div>

                <div className="w-full mt-6 space-y-3 text-[13px] text-left border-t border-border pt-5">
                  {[
                    { icon: Mail, text: form.email || "No email provided" },
                    { icon: Phone, text: form.phone || "No phone provided" },
                    ...(data.joined ? [{ icon: Calendar, text: "Joined " + new Date(data.joined).toLocaleDateString(undefined, { month: "long", year: "numeric" }) }] : []),
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-muted-foreground">
                      <div className="p-1.5 rounded-lg bg-primary/10 shrink-0">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="truncate">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Clean Stat Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="grid grid-cols-2 gap-3"
            >
              <StatCard value={stat(courses)} label="Courses started" icon={BookOpen} accent="text-primary bg-primary/10" />
              <StatCard value={stat(progress.completedLessons.length)} label="Lessons Completed" icon={BookOpenCheck} accent="text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" />
              <StatCard value={stat(progress.xp)} label="XP earned" icon={Zap} accent="text-sky-600 dark:text-sky-400 bg-sky-500/10" />
              <StatCard value={stat(data.solved.length)} label="Problems solved" icon={TrendingUp} accent="text-amber-600 dark:text-amber-400 bg-amber-500/10" />
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8">
            {/* Tab Nav */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-card border border-border shadow-xs mb-6 overflow-x-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map((tab) => (
                <TabBtn 
                  key={tab.id} 
                  active={activeTab === tab.id} 
                  onClick={() => setActiveTab(tab.id)} 
                  icon={tab.icon} 
                  label={tab.label} 
                />
              ))}
            </motion.div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {/* ── Personal Info ── */}
                {activeTab === "personal" && (
                  <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between p-6 pb-4 border-b border-border">
                      <div>
                        <h2 className="text-[17px] font-bold text-foreground">Personal Information</h2>
                        <p className="text-[13px] text-muted-foreground mt-0.5">Update your details and public student profile.</p>
                      </div>
                      {isEditing ? (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => setIsEditing(false)}
                            className="rounded-xl border-border text-foreground hover:bg-muted h-9 px-4 text-[13px] font-medium"
                          >
                            <X className="w-3.5 h-3.5 mr-1.5" /> Cancel
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={handleSave}
                            className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-4 text-[13px] font-semibold shadow-xs"
                          >
                            <Check className="w-3.5 h-3.5 mr-1.5" /> Save Changes
                          </Button>
                        </div>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => setIsEditing(true)}
                          className="rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4 text-[13px] font-semibold transition-all shadow-xs"
                        >
                          Edit Profile <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                      )}
                    </div>
                    <div className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="First Name">
                          <Input 
                            value={form.firstName} 
                            readOnly={!isEditing}
                            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                            className={inputClass(isEditing)} 
                          />
                        </Field>
                        <Field label="Last Name">
                          <Input 
                            value={form.lastName} 
                            readOnly={!isEditing}
                            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                            className={inputClass(isEditing)} 
                          />
                        </Field>
                        <Field label="Email Address">
                          <Input 
                            type="email" 
                            value={form.email}
                            readOnly
                            className={inputClass(false)}
                          />
                        </Field>
                        <Field label="Phone Number">
                          <Input 
                            type="tel" 
                            value={form.phone} 
                            readOnly={!isEditing}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className={inputClass(isEditing)} 
                          />
                        </Field>
                      </div>
                      <div className="h-px bg-border" />
                      <Field label="Bio">
                        <Textarea 
                          value={form.bio} 
                          readOnly={!isEditing}
                          onChange={(e) => setForm({ ...form, bio: e.target.value })}
                          placeholder="Tell us about yourself and your learning goals..."
                          className={`min-h-[110px] resize-y rounded-xl text-[14px] transition-all ${
                            isEditing 
                              ? "bg-background border border-primary/50 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-xs" 
                              : "bg-muted/40 border border-border text-foreground font-medium cursor-default"
                          }`} 
                        />
                        <p className="text-[12px] text-muted-foreground mt-1">Brief description for your student profile. URLs are hyperlinked.</p>
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── Achievements & Badges ── */}
                {activeTab === "achievements" && (
                  <div className="space-y-6">
                    <ImportGuestWork />
                    {/* Badges */}
                    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                      <div className="p-6 pb-4 border-b border-border">
                        <h2 className="text-[17px] font-bold text-foreground flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-amber-500" /> Badges & Milestones
                        </h2>
                        <p className="text-[13px] text-muted-foreground mt-0.5">Showcase your dedication and curriculum milestones.</p>
                      </div>
                      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {progress.badges.length === 0 && <p className="col-span-full text-muted-foreground">No badges earned yet.</p>}
                        {progress.badges.map(badge => (
                          <div key={badge} className="rounded-xl border p-4 text-center">
                            <Award className="mx-auto mb-3 text-primary" />{badge}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Preferences ── */}
                {activeTab === "preferences" && (
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-3 p-6 pb-4 border-b border-border">
                        <div>
                          <h2 className="text-[17px] font-bold text-foreground">Onboarding & Focus Plan</h2>
                          <p className="text-[13px] text-muted-foreground mt-0.5">
                            Your chosen track, interviewer style, and daily rhythm.
                          </p>
                        </div>
                        <Link
                          href="/onboarding"
                          className={buttonVariants({
                            size: "sm",
                            variant: "outline",
                            className:
                              "rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground h-9 px-4 text-[13px] font-semibold",
                          })}
                        >
                          {onboarding?.completed ? "Customize setup" : "Complete setup"}{" "}
                          <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                      <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Compass className="w-3.5 h-3.5 text-primary" /> Track & Stage
                          </p>
                          <p className="mt-1 text-sm font-semibold text-foreground">
                            {onboarding?.completed ? getTrackOption(onboarding.primaryTrack).title : "Not configured yet"}
                          </p>
                          {onboarding?.experienceStage && (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {getStageOption(onboarding.experienceStage)?.label}
                            </p>
                          )}
                        </div>
                        <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Mic className="w-3.5 h-3.5 text-primary" /> AI Interviewer
                          </p>
                          <p className="mt-1 text-sm font-semibold text-foreground">
                            {onboarding?.preferredPersonalityId ? onboarding.preferredPersonalityId.replace(/_/g, " ") : "Friendly Conversational"}
                          </p>
                        </div>
                        <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Clock3 className="w-3.5 h-3.5 text-primary" /> Daily Target
                          </p>
                          <p className="mt-1 text-sm font-semibold text-foreground">
                            {onboarding?.dailyGoalMinutes ? `${onboarding.dailyGoalMinutes} min / day` : "Not set yet"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                      <div className="p-6 pb-4 border-b border-border">
                        <h2 className="text-[17px] font-bold text-foreground">Learning Preferences</h2>
                        <p className="text-[13px] text-muted-foreground mt-0.5">Customize your learning and reading experience.</p>
                      </div>
                      <div className="p-6 space-y-3">
                        <PrefRow 
                          icon={Settings} 
                          title="Dark Mode"
                          desc="Toggle between sleek dark slate and crisp academic light theme."
                          enabled={theme === "dark"} 
                          onChange={() => toggleTheme()} 
                        />
                        <PrefRow 
                          icon={BookOpen} 
                          title="Auto-advance Next Lesson"
                          desc="Automatically progress to the next lesson when finishing a reading."
                          enabled={prefs.autoPlay} 
                          onChange={(v) => setPrefs({ ...prefs, autoPlay: v })} 
                        />
                        <PrefRow 
                          icon={Sparkles} 
                          title="Show Code Explanations"
                          desc="Display contextual line-by-line annotations in code snippets."
                          enabled={prefs.codeExplain} 
                          onChange={(v) => setPrefs({ ...prefs, codeExplain: v })} 
                        />
                        <PrefRow 
                          icon={Zap} 
                          title="Compact View"
                          desc="Display more reading content on screen with condensed vertical margins."
                          enabled={prefs.compactView} 
                          onChange={(v) => setPrefs({ ...prefs, compactView: v })} 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Security ── */}
                {activeTab === "security" && (
                  <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                    <div className="p-6 pb-4 border-b border-border">
                      <h2 className="text-[17px] font-bold text-foreground">Security Settings</h2>
                      <p className="text-[13px] text-muted-foreground mt-0.5">{passwordHint}</p>
                    </div>
                    <div className="p-6 space-y-5">
                      {(["current", "new_", "confirm"] as const).map((key) => (
                        <Field key={key} label={key === "current" ? "Current Password" : key === "new_" ? "New Password" : "Confirm New Password"}>
                          <div className="relative">
                            <Input
                              type={showPassword[key] ? "text" : "password"}
                              placeholder="••••••••"
                              autoComplete={key === "current" ? "current-password" : "new-password"}
                              value={passwords[key]}
                              onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })}
                              className="h-11 rounded-xl border-border bg-muted/30 text-foreground text-[14px] pr-10 focus:border-primary focus:ring-primary/20"
                            />
                            <button
                              type="button"
                              aria-label={showPassword[key] ? "Hide password" : "Show password"}
                              onClick={() => setShowPassword({ ...showPassword, [key]: !showPassword[key] })}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                              {showPassword[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </Field>
                      ))}
                      {passwords.new_ && passwords.confirm && passwords.new_ !== passwords.confirm && (
                        <p className="text-[12px] text-rose-500 font-medium">Passwords do not match.</p>
                      )}
                    </div>
                    <div className="px-6 pb-6">
                      <Button
                        onClick={changePassword}
                        disabled={busy || !passwords.current || !passwords.new_ || passwords.new_ !== passwords.confirm}
                        className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground h-10 px-6 text-[13px] font-semibold shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Update Password and Sign Out
                      </Button>
                    </div>
                  </div>
                )}

                {/* ── Notifications ── */}
                {activeTab === "notifications" && (
                  <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
                    <div className="p-6 pb-4 border-b border-border">
                      <h2 className="text-[17px] font-bold text-foreground">Notification Preferences</h2>
                      <p className="text-[13px] text-muted-foreground mt-0.5">Choose which updates and alerts you wish to receive.</p>
                    </div>
                    <div className="p-6 space-y-3">
                      <PrefRow icon={BookOpen} title="Course Updates"
                        desc="Get notified when new lessons or quizzes are added to enrolled courses."
                        enabled={notifs.courseUpdates} onChange={(v) => setNotifs({ ...notifs, courseUpdates: v })} />
                      <PrefRow icon={MessageSquare} title="Discussion Replies"
                        desc="Receive notifications when students or mentors reply to questions."
                        enabled={notifs.discussions} onChange={(v) => setNotifs({ ...notifs, discussions: v })} />
                      <PrefRow icon={Award} title="Milestone & Badge Alerts"
                        desc="Celebrate when you complete modules or earn achievement badges."
                        enabled={notifs.achievements} onChange={(v) => setNotifs({ ...notifs, achievements: v })} />
                      <PrefRow icon={Mail} title="Weekly Progress Digest"
                        desc="Receive a weekly summary email of your study streak and completed topics."
                        enabled={notifs.weeklyDigest} onChange={(v) => setNotifs({ ...notifs, weeklyDigest: v })} />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            {(activeTab === "preferences" || activeTab === "notifications") && (
              <Button disabled={busy || isLoading} onClick={handleSave} className="mt-5">Save settings</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
