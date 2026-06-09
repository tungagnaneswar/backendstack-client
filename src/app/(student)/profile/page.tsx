"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import {
  User, Mail, Phone, MapPin, BookOpen, Settings, Bell, Shield,
  Camera, Award, Calendar, GraduationCap, MessageSquare,
  ArrowLeft, Check, X, Eye, EyeOff, Sparkles, ChevronRight,
  TrendingUp, Clock, Zap
} from "lucide-react";
import * as Icons from "lucide-react";
import { mockDashboardData } from "@/data/mock/dashboard";
import { profileService, ProfileData } from "@/shared/services/profileService";

/* ───── Toggle Switch ───── */
function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ${enabled ? "bg-gradient-to-r from-indigo-600 to-violet-600" : "bg-slate-200"
        }`}
    >
      <span
        className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform duration-200 ${enabled ? "translate-x-5" : "translate-x-0"
          }`}
      />
    </button>
  );
}

/* ───── Stat Card ───── */
function StatCard({ value, label, color, icon: Icon }: { value: string; label: string; color: string; icon: React.ElementType }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative rounded-2xl border border-indigo-100/60 bg-white p-5 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${color} opacity-[0.07] rounded-full -mr-6 -mt-6 group-hover:opacity-[0.12] transition-opacity`} />
      <Icon className="w-5 h-5 text-slate-400 mb-3" />
      <p className={`text-3xl font-black tracking-tight bg-gradient-to-br ${color} bg-clip-text text-transparent`}>{value}</p>
      <p className="text-[13px] text-slate-500 font-medium mt-1">{label}</p>
    </motion.div>
  );
}

/* ───── Tab Button ───── */
function TabBtn({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: React.ElementType; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium rounded-xl transition-all duration-200 whitespace-nowrap ${active
        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25"
        : "text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/70"
        }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}

/* ───── Field ───── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[13px] font-semibold text-slate-700 tracking-tight">{label}</label>
      {children}
    </div>
  );
}

/* ───── Preference Row ───── */
function PrefRow({ icon: Icon, title, desc, enabled, onChange }: {
  icon: React.ElementType; title: string; desc: string; enabled: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl border border-indigo-100/60 bg-white hover:bg-indigo-50/30 hover:border-indigo-200/80 transition-all duration-200 group">
      <div className="flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
          <Icon className="w-4.5 h-4.5" />
        </div>
        <div>
          <h4 className="text-[14px] font-semibold text-slate-800">{title}</h4>
          <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
        </div>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  );
}

/* ═══════ MAIN ═══════ */
export default function ProfilePage() {
  const router = useRouter();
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

  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        if (data) {
          setForm({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            email: data.email || "",
            phone: data.phone || "",
            bio: data.bio || "",
          });
          if (data.preferences) setPrefs(data.preferences);
          if (data.notifications) setNotifs(data.notifications);
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setIsEditing(false);
    try {
      await profileService.updateProfile({
        ...form,
        preferences: prefs,
        notifications: notifs
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (error) {
      console.error("Failed to update profile", error);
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
    `h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] focus:border-indigo-400 focus:ring-indigo-400/20 transition-all ${editing ? "bg-white border-indigo-200" : "cursor-default"
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative pt-24">
      {/* Background decorations (matching hero) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e0e7ff_1px,transparent_1px),linear-gradient(to_bottom,#e0e7ff_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-violet-300/30 via-indigo-300/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-gradient-to-bl from-amber-200/20 via-pink-200/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top bar: Go Back + Success toast */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-[14px] font-medium text-slate-600 hover:text-indigo-700 hover:bg-white/80 backdrop-blur-sm border border-transparent hover:border-indigo-100 transition-all duration-200 group"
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
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[13px] font-medium"
              >
                <Check className="w-4 h-4" />
                Changes saved successfully!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>


        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 z-10 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-xl shadow-indigo-900/[0.06] overflow-hidden"
            >
              {/* Mini Card Banner */}
              <div className="h-32 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl -ml-10 -mb-10" />
              </div>

              <div className="pb-6 flex flex-col items-center text-center px-6 relative">
                <div className="relative group -mt-16 mb-4">
                  <Avatar className="w-28 h-28 ring-4 ring-white shadow-xl bg-white">
                    <AvatarImage src="https://i.pravatar.cc/150?u=gnanadhan" alt="Gnaneswar" />
                    <AvatarFallback className="text-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold">GN</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-1 right-1 p-2 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-110">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900">{form.firstName} {form.lastName}</h1>
                <p className="text-[13px] text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
                  <GraduationCap className="w-4 h-4 text-indigo-500" />
                  Computer Science Student
                </p>

                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200/60 text-[12px] font-semibold text-indigo-600">
                    <Sparkles className="w-3 h-3 text-amber-500" /> Pro Member
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-[12px] font-semibold text-emerald-600">
                    <Zap className="w-3 h-3" /> Active
                  </span>
                </div>

                <div className="w-full mt-6 space-y-3 text-[13px] text-left">
                  {[
                    { icon: Mail, text: form.email || "No email provided" },
                    { icon: Phone, text: form.phone || "No phone provided" },
                    { icon: MapPin, text: "Campus Library" },
                    { icon: Calendar, text: "Joined August 2023" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-slate-500">
                      <div className="p-1.5 rounded-lg bg-indigo-50">
                        <Icon className="w-3.5 h-3.5 text-indigo-500" />
                      </div>
                      <span className="truncate">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="grid grid-cols-2 gap-3"
            >
              <StatCard value="12" label="Courses" color="from-indigo-500 to-violet-500" icon={BookOpen} />
              <StatCard value="8" label="Certificates" color="from-emerald-500 to-teal-500" icon={Award} />
              <StatCard value="145h" label="Hours Learned" color="from-blue-500 to-indigo-500" icon={Clock} />
              <StatCard value="94%" label="Completion" color="from-amber-500 to-orange-500" icon={TrendingUp} />
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8 lg:pt-6">
            {/* Tab Nav */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/70 backdrop-blur-sm border border-indigo-100/60 shadow-sm mb-6 overflow-x-auto"
            >
              {tabs.map((tab) => (
                <TabBtn key={tab.id} active={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} icon={tab.icon} label={tab.label} />
              ))}
            </motion.div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                {/* ── Personal Info ── */}
                {activeTab === "personal" && (
                  <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                    <div className="flex items-center justify-between p-6 pb-4 border-b border-indigo-50">
                      <div>
                        <h2 className="text-[18px] font-bold text-slate-900">Personal Information</h2>
                        <p className="text-[13px] text-slate-500 mt-0.5">Update your details and public profile.</p>
                      </div>
                      {isEditing ? (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}
                            className="rounded-xl border-slate-200 text-slate-600 h-9 px-4 text-[13px]">
                            <X className="w-3.5 h-3.5 mr-1.5" /> Cancel
                          </Button>
                          <Button size="sm" onClick={handleSave}
                            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-9 px-4 text-[13px] shadow-md shadow-indigo-500/20">
                            <Check className="w-3.5 h-3.5 mr-1.5" /> Save Changes
                          </Button>
                        </div>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}
                          className="rounded-xl border-indigo-200 text-indigo-700 hover:bg-indigo-50 h-9 px-4 text-[13px]">
                          Edit Profile <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                      )}
                    </div>
                    <div className="p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="First Name">
                          <Input value={form.firstName} disabled={!isEditing}
                            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                            className={inputClass(isEditing)} />
                        </Field>
                        <Field label="Last Name">
                          <Input value={form.lastName} disabled={!isEditing}
                            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                            className={inputClass(isEditing)} />
                        </Field>
                        <Field label="Email Address">
                          <Input type="email" value={form.email} disabled={!isEditing}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className={inputClass(isEditing)} />
                        </Field>
                        <Field label="Phone Number">
                          <Input type="tel" value={form.phone} disabled={!isEditing}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className={inputClass(isEditing)} />
                        </Field>
                      </div>
                      <div className="h-px bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent" />
                      <Field label="Bio">
                        <Textarea value={form.bio} disabled={!isEditing}
                          onChange={(e) => setForm({ ...form, bio: e.target.value })}
                          className={`min-h-[110px] resize-y rounded-xl border-indigo-100/80 text-[14px] ${isEditing ? "bg-white border-indigo-200" : "bg-slate-50/50"}`} />
                        <p className="text-[12px] text-slate-400 mt-1">Brief description for your profile. URLs are hyperlinked.</p>
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── Achievements & Certificates ── */}
                {activeTab === "achievements" && (
                  <div className="space-y-6">
                    {/* Certificates */}
                    <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                      <div className="p-6 pb-4 border-b border-indigo-50 flex items-center justify-between">
                        <div>
                          <h2 className="text-[18px] font-bold text-slate-900 flex items-center gap-2">
                            <Award className="w-5 h-5 text-emerald-500" /> Certificates
                          </h2>
                          <p className="text-[13px] text-slate-500 mt-0.5">Your official course and path completion credentials.</p>
                        </div>
                      </div>
                      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockDashboardData.certificates.map(cert => (
                          <div key={cert.id} className="border border-slate-200/60 rounded-2xl p-4 flex gap-4 hover:border-emerald-200 hover:shadow-md hover:shadow-emerald-500/5 transition-all group cursor-pointer">
                            <div className="w-20 h-16 bg-slate-100 rounded-lg border border-slate-200 flex flex-col items-center justify-center shrink-0 group-hover:bg-emerald-50 transition-colors">
                              <Award className="w-6 h-6 text-slate-400 group-hover:text-emerald-500" />
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{cert.title}</h4>
                              <p className="text-[12px] font-semibold text-slate-500 mt-1">Issued {cert.issueDate}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                      <div className="p-6 pb-4 border-b border-indigo-50">
                        <h2 className="text-[18px] font-bold text-slate-900 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-amber-500" /> Badges & Milestones
                        </h2>
                        <p className="text-[13px] text-slate-500 mt-0.5">Showcase your dedication and progress.</p>
                      </div>
                      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {mockDashboardData.achievements.map(badge => {
                          const BadgeIcon = (Icons[badge.icon as keyof typeof Icons] as React.ElementType) || Award;
                          return (
                            <div key={badge.id} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center text-center hover:bg-white hover:border-amber-200 hover:shadow-md transition-all group">
                              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <BadgeIcon className="w-6 h-6" />
                              </div>
                              <h4 className="font-bold text-slate-900 text-[13px]">{badge.title}</h4>
                              <p className="text-[11px] font-semibold text-slate-400 mt-1">{badge.earnedAt}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Preferences ── */}
                {activeTab === "preferences" && (
                  <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                    <div className="p-6 pb-4 border-b border-indigo-50">
                      <h2 className="text-[18px] font-bold text-slate-900">Learning Preferences</h2>
                      <p className="text-[13px] text-slate-500 mt-0.5">Customize your learning experience.</p>
                    </div>
                    <div className="p-6 space-y-3">
                      <PrefRow icon={BookOpen} title="Auto-play Next Video"
                        desc="Automatically start the next lesson when finishing the current one."
                        enabled={prefs.autoPlay} onChange={(v) => setPrefs({ ...prefs, autoPlay: v })} />
                      <PrefRow icon={Sparkles} title="Show Code Explanations"
                        desc="Display line-by-line explanations in code snippets."
                        enabled={prefs.codeExplain} onChange={(v) => setPrefs({ ...prefs, codeExplain: v })} />
                      <PrefRow icon={Settings} title="Dark Mode"
                        desc="Switch to a dark theme for more comfortable viewing at night."
                        enabled={prefs.darkMode} onChange={(v) => setPrefs({ ...prefs, darkMode: v })} />
                      <PrefRow icon={Zap} title="Compact View"
                        desc="Show more content on screen with reduced spacing."
                        enabled={prefs.compactView} onChange={(v) => setPrefs({ ...prefs, compactView: v })} />
                    </div>
                  </div>
                )}

                {/* ── Security ── */}
                {activeTab === "security" && (
                  <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                    <div className="p-6 pb-4 border-b border-indigo-50">
                      <h2 className="text-[18px] font-bold text-slate-900">Security Settings</h2>
                      <p className="text-[13px] text-slate-500 mt-0.5">Manage your password and account security.</p>
                    </div>
                    <div className="p-6 space-y-5">
                      {(["current", "new_", "confirm"] as const).map((key) => (
                        <Field key={key} label={key === "current" ? "Current Password" : key === "new_" ? "New Password" : "Confirm New Password"}>
                          <div className="relative">
                            <Input
                              type={showPassword[key] ? "text" : "password"}
                              placeholder="••••••••"
                              value={passwords[key]}
                              onChange={(e) => setPasswords({ ...passwords, [key]: e.target.value })}
                              className="h-11 rounded-xl border-indigo-100/80 bg-slate-50/50 text-[14px] pr-10 focus:border-indigo-400 focus:ring-indigo-400/20"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword({ ...showPassword, [key]: !showPassword[key] })}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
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
                        disabled={!passwords.current || !passwords.new_ || passwords.new_ !== passwords.confirm}
                        className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white h-10 px-6 text-[13px] font-medium shadow-md shadow-indigo-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Update Password
                      </Button>
                    </div>
                  </div>
                )}

                {/* ── Notifications ── */}
                {activeTab === "notifications" && (
                  <div className="rounded-3xl border border-indigo-100/60 bg-white/90 backdrop-blur-sm shadow-lg shadow-indigo-900/[0.04] overflow-hidden">
                    <div className="p-6 pb-4 border-b border-indigo-50">
                      <h2 className="text-[18px] font-bold text-slate-900">Notification Preferences</h2>
                      <p className="text-[13px] text-slate-500 mt-0.5">Choose what updates you want to receive.</p>
                    </div>
                    <div className="p-6 space-y-3">
                      <PrefRow icon={BookOpen} title="Course Updates"
                        desc="Get notified when new content is added to your courses."
                        enabled={notifs.courseUpdates} onChange={(v) => setNotifs({ ...notifs, courseUpdates: v })} />
                      <PrefRow icon={MessageSquare} title="Discussion Replies"
                        desc="Receive alerts when someone replies to your comments."
                        enabled={notifs.discussions} onChange={(v) => setNotifs({ ...notifs, discussions: v })} />
                      <PrefRow icon={Award} title="Achievement Alerts"
                        desc="Be notified when you earn badges or complete milestones."
                        enabled={notifs.achievements} onChange={(v) => setNotifs({ ...notifs, achievements: v })} />
                      <PrefRow icon={Mail} title="Weekly Digest"
                        desc="Receive a weekly summary of your learning progress."
                        enabled={notifs.weeklyDigest} onChange={(v) => setNotifs({ ...notifs, weeklyDigest: v })} />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

