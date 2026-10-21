'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
    Heart, Sparkles, Coffee, Share2, 
    BookOpen, CheckCircle2, ArrowRight, ShieldCheck, 
    MessageSquare, Send, Check, Copy, ExternalLink,
    Zap, Users, Laptop, Gift, Loader2, AlertCircle
} from 'lucide-react';

export function SupportPage() {
    const [copiedUpi, setCopiedUpi] = useState(false);
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    const [feedbackText, setFeedbackText] = useState('');
    const [feedbackEmail, setFeedbackEmail] = useState('');
    const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
    const [feedbackError, setFeedbackError] = useState<string | null>(null);

    const [paymentTab, setPaymentTab] = useState<'upi' | 'giftcard'>('upi');
    const [giftCode, setGiftCode] = useState('');
    const [giftSubmitted, setGiftSubmitted] = useState(false);
    const [isSubmittingGift, setIsSubmittingGift] = useState(false);
    const [giftError, setGiftError] = useState<string | null>(null);
    const [copiedGiftEmail, setCopiedGiftEmail] = useState(false);

    const upiId = "gnanadhanhub@gmail.com";
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    const handleCopyUpi = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(upiId);
            setCopiedUpi(true);
            setTimeout(() => setCopiedUpi(false), 2000);
        }
    };

    const handleCopyGiftEmail = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(upiId);
            setCopiedGiftEmail(true);
            setTimeout(() => setCopiedGiftEmail(false), 2000);
        }
    };

    const handleGiftSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const code = giftCode.trim();
        if (!code) return;
        if (code.length < 4) {
            setGiftError('Please enter a valid gift card claim code (at least 4 characters).');
            return;
        }

        setIsSubmittingGift(true);
        setGiftError(null);

        try {
            const res = await fetch(`${apiUrl}/support/gift-card`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code }),
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.error || 'Failed to submit gift card code. Please try again.');
            }
            setGiftSubmitted(true);
            setGiftCode('');
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Network error. Please try again.';
            setGiftError(message);
        } finally {
            setIsSubmittingGift(false);
        }
    };

    const handleFeedbackSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const text = feedbackText.trim();
        if (!text) return;

        setIsSubmittingFeedback(true);
        setFeedbackError(null);

        try {
            const res = await fetch(`${apiUrl}/support/feedback`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: feedbackEmail.trim() || undefined,
                    feedback: text,
                }),
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.error || 'Failed to submit feedback. Please try again.');
            }
            setFeedbackSubmitted(true);
            setFeedbackText('');
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Network error. Please try again.';
            setFeedbackError(message);
        } finally {
            setIsSubmittingFeedback(false);
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            {/* ── Hero Section ──────────────────────────────────────────────── */}
            <section className="pt-24 md:pt-32 pb-14 relative overflow-hidden text-center">
                {/* Background ambient lighting */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[520px] bg-primary/10 rounded-full blur-[140px]" />
                </div>

                <div className="container-page max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-[13px] font-semibold text-rose-600 dark:text-rose-400 mb-6 shadow-xs">
                        <Heart className="w-3.5 h-3.5 fill-current" />
                        <span>100% Free Developer Education · Community Powered</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-foreground tracking-tight leading-[1.12] mb-6">
                        Help us keep Gnanadhan{' '}
                        <span className="gradient-text">
                            100% free for everyone.
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto font-normal">
                        We believe quality computer science education and career tools should never be locked behind expensive paywalls. Here is how you can support our mission.
                    </p>

                    {/* Quick Highlights */}
                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-[13px] text-muted-foreground pt-6 border-t border-border/60">
                        <span className="flex items-center gap-2 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            Zero Course Paywalls
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <Laptop className="w-4 h-4 text-primary shrink-0" />
                            Production-Grade Curriculum
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <Users className="w-4 h-4 text-amber-500 shrink-0" />
                            Student-First Platform
                        </span>
                    </div>
                </div>
            </section>

            {/* ── 4 Ways to Support ─────────────────────────────────────────── */}
            <section className="section-padding pt-0 pb-16">
                <div className="container-page max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary mb-3">
                            <Sparkles className="w-3.5 h-3.5" /> High-Impact Ways to Help
                        </span>
                        <h2 className="text-3xl font-black text-foreground tracking-tight">
                            Choose how you&apos;d like to contribute
                        </h2>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            Supporting Gnanadhan doesn&apos;t just mean financial sponsorship — spreading the word or contributing technical feedback makes an enormous difference.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* 1. Share with College Peers */}
                        <div className="p-7 rounded-2xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5 border border-blue-500/20">
                                    <Share2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Spread the Word on Campus & Socials
                                </h3>
                                <p className="text-[14px] text-muted-foreground leading-relaxed mb-6 font-normal">
                                    Share Gnanadhan with your college WhatsApp groups, Discord servers, and LinkedIn network. Every student who finds a free alternative to an expensive bootcamp is a win for the community.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                                <span className="text-xs font-semibold text-muted-foreground">Impact: Highest Organic Reach</span>
                                <a
                                    href="https://www.linkedin.com/sharing/share-offsite/?url=https://gnanadhan.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                >
                                    <span>Share on LinkedIn</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>

                        {/* 2. Sponsor Server & Hosting Costs */}
                        <div className="p-7 rounded-2xl bg-card border border-primary/30 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                            <div>
                                <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                                    <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-500/20">
                                        <Coffee className="w-6 h-6" />
                                    </div>

                                    {/* Payment Method Switcher Tabs */}
                                    <div className="inline-flex p-1 bg-muted/60 border border-border/80 rounded-xl text-xs font-semibold">
                                        <button
                                            type="button"
                                            onClick={() => setPaymentTab('upi')}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                paymentTab === 'upi'
                                                    ? 'bg-primary text-primary-foreground shadow-2xs font-bold'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            UPI Transfer
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPaymentTab('giftcard')}
                                            className={`px-3 py-1 rounded-lg transition-all inline-flex items-center gap-1 ${
                                                paymentTab === 'giftcard'
                                                    ? 'bg-amber-500 text-amber-950 shadow-2xs font-bold'
                                                    : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            <Gift className="w-3 h-3" />
                                            <span>Amazon Gift Card</span>
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    {paymentTab === 'upi' ? 'Buy Us a Coffee / UPI Sponsorship' : 'Send an Amazon Gift Card'}
                                </h3>
                                <p className="text-[13px] text-muted-foreground leading-relaxed mb-4 font-normal">
                                    {paymentTab === 'upi'
                                        ? 'Help cover server hosting, database clusters, and domain renewals. Any voluntary contribution directly powers 100% free education.'
                                        : 'Prefer digital gift cards? Send an Amazon e-Gift Card directly to our email or submit your claim code below to sponsor platform servers.'}
                                </p>

                                {paymentTab === 'upi' ? (
                                    /* UPI Content */
                                    <div className="p-3.5 rounded-xl bg-muted/40 border border-border/70 flex items-center justify-between gap-3 mb-6">
                                        <div className="min-w-0">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">UPI / Email ID</span>
                                            <span className="font-mono font-bold text-xs text-foreground truncate block">{upiId}</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleCopyUpi}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold shrink-0 hover:bg-primary/90 transition-colors"
                                        >
                                            {copiedUpi ? (
                                                <>
                                                    <Check className="w-3.5 h-3.5" /> Copied!
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-3.5 h-3.5" /> Copy UPI
                                                </>
                                            )}
                                        </button>
                                    </div>
                                ) : (
                                    /* Amazon Gift Card Content */
                                    <div className="space-y-3 mb-6">
                                        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <div>
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 block">
                                                        Amazon Recipient Email
                                                    </span>
                                                    <span className="font-mono font-bold text-xs text-foreground">{upiId}</span>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleCopyGiftEmail}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 text-amber-950 text-[11px] font-bold shrink-0 hover:bg-amber-400 transition-colors"
                                                >
                                                    {copiedGiftEmail ? (
                                                        <>
                                                            <Check className="w-3 h-3" /> Copied
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Copy className="w-3 h-3" /> Copy Email
                                                        </>
                                                    )}
                                                </button>
                                            </div>

                                            <a
                                                href="https://www.amazon.in/gp/product/B00KGE2EYC"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-card border border-amber-500/40 text-foreground text-xs font-bold hover:bg-muted transition-colors"
                                            >
                                                <span>Buy e-Gift Card on Amazon.in</span>
                                                <ExternalLink className="w-3.5 h-3.5 text-amber-500" />
                                            </a>
                                        </div>

                                        {/* Direct Claim Code Submission */}
                                        {giftSubmitted ? (
                                            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center space-y-1.5">
                                                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                    <span>Gift card code saved securely!</span>
                                                </div>
                                                <p className="text-[11px] text-muted-foreground">
                                                    Thank you so much for powering free computer science education at Gnanadhan!
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setGiftSubmitted(false);
                                                        setGiftError(null);
                                                    }}
                                                    className="text-[11px] font-semibold text-primary hover:underline pt-1 block mx-auto"
                                                >
                                                    Submit another code
                                                </button>
                                            </div>
                                        ) : (
                                            <form onSubmit={handleGiftSubmit} className="space-y-2 pt-1">
                                                {giftError && (
                                                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] font-medium">
                                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{giftError}</span>
                                                    </div>
                                                )}
                                                <div className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        placeholder="Have a voucher code? (e.g. ABCD-1234)"
                                                        value={giftCode}
                                                        disabled={isSubmittingGift}
                                                        onChange={(e) => {
                                                            setGiftCode(e.target.value);
                                                            if (giftError) setGiftError(null);
                                                        }}
                                                        className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-border bg-background text-foreground focus:outline-hidden focus:border-primary disabled:opacity-60"
                                                    />
                                                    <button
                                                        type="submit"
                                                        disabled={isSubmittingGift || !giftCode.trim()}
                                                        className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors shrink-0 disabled:opacity-50 inline-flex items-center gap-1.5"
                                                    >
                                                        {isSubmittingGift ? (
                                                            <>
                                                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                                <span>Saving...</span>
                                                            </>
                                                        ) : (
                                                            <span>Submit Code</span>
                                                        )}
                                                    </button>
                                                </div>
                                            </form>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                                <span>100% voluntary · Zero obligations</span>
                                <span className="font-semibold text-foreground">Gnanadhan Educational Fund</span>
                            </div>
                        </div>

                        {/* 3. Submit Tech Hiring Leads */}
                        <div className="p-7 rounded-2xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5 border border-emerald-500/20">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Share Verified Off-Campus Drives
                                </h3>
                                <p className="text-[14px] text-muted-foreground leading-relaxed mb-6 font-normal">
                                    If you spot an active off-campus drive, fresher hiring announcement, or internship opening on LinkedIn or Twitter/X, share the direct link to our curated Job Board.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                                <span className="text-xs font-semibold text-muted-foreground">Helps 2024 / 2025 / 2026 Batches</span>
                                <Link
                                    href="/jobs"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                >
                                    <span>Open Jobs Board</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* 4. Suggest Topics & Report Bugs */}
                        <div className="p-7 rounded-2xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-5 border border-purple-500/20">
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Give Feedback & Suggest Topics
                                </h3>
                                <p className="text-[14px] text-muted-foreground leading-relaxed mb-6 font-normal">
                                    Tell us what topics, frameworks, or interview patterns you want covered next. Whether it&apos;s Spring Boot microservices, System Design deep-dives, or DSA patterns.
                                </p>
                            </div>
                            <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                                <span className="text-xs font-semibold text-muted-foreground">Continuous Improvement</span>
                                <button
                                    onClick={() => document.getElementById('feedback-section')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                                >
                                    <span>Send Feedback Below ↓</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Interactive Feedback Box ──────────────────────────────────── */}
            <section id="feedback-section" className="section-padding bg-muted/20 border-t border-border">
                <div className="container-page max-w-3xl">
                    <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-sm relative overflow-hidden">
                        <div className="text-center max-w-xl mx-auto mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-black text-foreground tracking-tight">
                                Send feedback or request a topic
                            </h3>
                            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                Our editorial and engineering team reads every submission directly.
                            </p>
                        </div>

                        {feedbackSubmitted ? (
                            <div className="py-8 text-center space-y-3">
                                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-2 border border-emerald-500/20">
                                    <CheckCircle2 className="w-7 h-7" />
                                </div>
                                <h4 className="text-lg font-bold text-foreground">Thank you for your feedback!</h4>
                                <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
                                    Your message has been received. Thank you for helping us make Gnanadhan better for all learners.
                                </p>
                                <button
                                    onClick={() => {
                                        setFeedbackSubmitted(false);
                                        setFeedbackText('');
                                    }}
                                    className="mt-4 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold"
                                >
                                    Submit Another Note
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                                {feedbackError && (
                                    <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-medium">
                                        <AlertCircle className="w-4 h-4 shrink-0" />
                                        <span>{feedbackError}</span>
                                    </div>
                                )}
                                <div>
                                    <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                        Your Email (optional)
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        disabled={isSubmittingFeedback}
                                        value={feedbackEmail}
                                        onChange={(e) => {
                                            setFeedbackEmail(e.target.value);
                                            if (feedbackError) setFeedbackError(null);
                                        }}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-[13px] text-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary/30 disabled:opacity-60"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                        Your Feedback or Course Request <span className="text-rose-500">*</span>
                                    </label>
                                    <textarea
                                        required
                                        rows={4}
                                        disabled={isSubmittingFeedback}
                                        placeholder="What course or feature would you like to see? Have an idea to make Gnanadhan even better?"
                                        value={feedbackText}
                                        onChange={(e) => {
                                            setFeedbackText(e.target.value);
                                            if (feedbackError) setFeedbackError(null);
                                        }}
                                        className="w-full p-3.5 rounded-xl border border-border bg-background text-[13px] text-foreground focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary/30 resize-none disabled:opacity-60"
                                    />
                                </div>

                                <div className="flex justify-end pt-2">
                                    <button
                                        type="submit"
                                        disabled={isSubmittingFeedback || !feedbackText.trim()}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-[13px] rounded-xl shadow-xs transition-all duration-150 disabled:opacity-50"
                                    >
                                        {isSubmittingFeedback ? (
                                            <>
                                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                <span>Submitting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-3.5 h-3.5" />
                                                <span>Submit Note</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
