'use client';

import { useState } from 'react';
import { X, CheckCircle2, Send, Loader2, Sparkles, AlertCircle, Link2, Building2, Briefcase, GraduationCap } from 'lucide-react';

interface SubmitJobLeadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SubmitJobLeadModal({ isOpen, onClose }: SubmitJobLeadModalProps) {
    const [companyName, setCompanyName] = useState('');
    const [jobTitle, setJobTitle] = useState('');
    const [jobLink, setJobLink] = useState('');
    const [batch, setBatch] = useState('');
    const [source, setSource] = useState('LinkedIn');
    const [contributorNote, setContributorNote] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg('');

        if (!companyName.trim() || !jobTitle.trim() || !jobLink.trim()) {
            setErrorMsg('Please enter company name, job title, and the official hiring link.');
            return;
        }

        setIsSubmitting(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 800));
            setIsSubmitting(false);
            setIsSuccess(true);
        } catch {
            setIsSubmitting(false);
            setErrorMsg('Failed to submit hiring lead. Please try again.');
        }
    };

    const handleResetAndClose = () => {
        setIsSuccess(false);
        setErrorMsg('');
        setCompanyName('');
        setJobTitle('');
        setJobLink('');
        setBatch('');
        setContributorNote('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
                onClick={handleResetAndClose}
            />

            {/* Modal Box */}
            <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl p-6 sm:p-8 my-8 z-10 text-foreground overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-emerald-500 to-sky-500" />

                <button
                    onClick={handleResetAndClose}
                    className="absolute top-5 right-5 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Close modal"
                >
                    <X className="w-5 h-5" />
                </button>

                {isSuccess ? (
                    <div className="py-8 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-xs">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-foreground tracking-tight">Hiring Lead Submitted!</h3>
                        <p className="text-[14px] text-muted-foreground max-w-sm mx-auto leading-relaxed">
                            Thank you for helping fellow students. Our editorial team will verify the link and post it to the job board.
                        </p>
                        <div className="pt-4">
                            <button
                                onClick={handleResetAndClose}
                                className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-[13px] shadow-xs transition-all"
                            >
                                Back to Job Board
                            </button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <div className="mb-6 pr-8">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary border border-primary/20 mb-2">
                                <Sparkles className="w-3 h-3" />
                                Community Contribution
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
                                Submit a Tech Hiring Lead
                            </h2>
                            <p className="text-[13px] text-muted-foreground mt-1">
                                Spotted an active hiring drive or opening on LinkedIn or Twitter/X? Share it with the student community.
                            </p>
                        </div>

                        {errorMsg && (
                            <div className="mb-5 flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-medium">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{errorMsg}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                    Company Name <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Swiggy, Amazon, CRED, Razorpay"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-background text-[13px] text-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary/30"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                    Job / Role Title <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. SDE 1, Graduate Engineer Trainee, Backend Intern"
                                        value={jobTitle}
                                        onChange={(e) => setJobTitle(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-background text-[13px] text-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary/30"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                    Direct Link to Opening / Social Post <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative">
                                    <Link2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                                    <input
                                        type="url"
                                        required
                                        placeholder="https://www.linkedin.com/jobs/... or https://x.com/..."
                                        value={jobLink}
                                        onChange={(e) => setJobLink(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-border bg-background text-[13px] text-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary/30"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                                        Source Platform
                                    </label>
                                    <select
                                        value={source}
                                        onChange={(e) => setSource(e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-[12px] text-foreground focus:outline-hidden focus:border-primary"
                                    >
                                        <option value="LinkedIn">LinkedIn</option>
                                        <option value="Twitter/X">Twitter/X</option>
                                        <option value="Official Career Portal">Company Career Portal</option>
                                        <option value="Wellfound">Wellfound / AngelList</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                                        Eligible Batch (optional)
                                    </label>
                                    <div className="relative">
                                        <GraduationCap className="absolute left-3 top-2.5 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                                        <input
                                            type="text"
                                            placeholder="e.g. 2024 / 2025 Batch"
                                            value={batch}
                                            onChange={(e) => setBatch(e.target.value)}
                                            className="w-full pl-8 pr-2.5 py-2 rounded-xl border border-border bg-background text-[12px] text-foreground focus:outline-hidden focus:border-primary"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                                    Notes (optional, e.g. referral details or application deadline)
                                </label>
                                <textarea
                                    rows={2}
                                    placeholder="Add any extra instructions or notes..."
                                    value={contributorNote}
                                    onChange={(e) => setContributorNote(e.target.value)}
                                    className="w-full p-2.5 rounded-xl border border-border bg-background text-[12px] text-foreground focus:outline-hidden focus:border-primary resize-none"
                                />
                            </div>

                            <div className="pt-2 flex items-center justify-end gap-3 border-t border-border">
                                <button
                                    type="button"
                                    onClick={handleResetAndClose}
                                    className="px-4 py-2 rounded-xl border border-border hover:bg-muted text-foreground text-[12px] font-semibold transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="inline-flex items-center gap-2 px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-[12px] font-bold rounded-xl shadow-xs transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            <span>Submitting…</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-3.5 h-3.5" />
                                            <span>Submit Hiring Lead</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
