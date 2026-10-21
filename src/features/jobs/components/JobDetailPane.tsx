'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
    ArrowUpRight, CheckCircle2, Bookmark, Share2, 
    Check, MapPin, Clock, GraduationCap, Banknote, 
    ExternalLink, BookOpen, Coffee, Layers, Network, 
    ShieldCheck, Sparkles, X
} from 'lucide-react';
import { CuratedJob } from '../types';

interface JobDetailPaneProps {
    job: CuratedJob | null;
    isSaved: boolean;
    onToggleSave: (jobId: string) => void;
    onCloseMobile?: () => void;
}

export function JobDetailPane({ job, isSaved, onToggleSave, onCloseMobile }: JobDetailPaneProps) {
    const [isCopied, setIsCopied] = useState(false);

    if (!job) {
        return (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center text-muted-foreground flex flex-col items-center justify-center min-h-[420px]">
                <div className="w-12 h-12 rounded-2xl bg-muted/60 flex items-center justify-center mb-4 text-muted-foreground">
                    <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">Select an opportunity</h3>
                <p className="text-xs max-w-xs leading-relaxed">
                    Click any job from the left list to inspect full eligibility criteria, requirements, and direct application links.
                </p>
            </div>
        );
    }

    const handleCopy = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(job.sourceUrl);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    // Determine relevant course preparation bridge
    const isJavaOrBackend = job.tags.some(t => ['Java', 'Spring Boot', 'Backend', 'Go', 'Node.js'].includes(t));
    const isDsa = job.tags.some(t => ['DSA', 'Algorithms', 'Data Structures'].includes(t));
    const isSysDesign = job.tags.some(t => ['System Design', 'Distributed Systems', 'Kafka', 'Microservices'].includes(t));

    return (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm overflow-hidden flex flex-col relative">
            {/* Mobile close button */}
            {onCloseMobile && (
                <button
                    onClick={onCloseMobile}
                    className="lg:hidden absolute top-4 right-4 p-2 rounded-xl text-muted-foreground hover:bg-muted"
                    aria-label="Close details"
                >
                    <X className="w-5 h-5" />
                </button>
            )}

            {/* Top Company & Source Bar */}
            <div className="flex items-start justify-between gap-4 mb-4 pr-6 lg:pr-0">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0 border ${job.companyColor || 'bg-primary/10 text-primary border-primary/20'}`}>
                        {job.company.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-base font-bold text-foreground">{job.company}</span>
                            {job.verified && (
                                <span title="Verified Posting" className="inline-flex">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                </span>
                            )}
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                            Sourced via <strong className="text-foreground">{job.source}</strong> · {job.postedAt}
                        </span>
                    </div>
                </div>

                {/* Bookmark Toggle */}
                <button
                    onClick={() => onToggleSave(job.id)}
                    className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
                        isSaved 
                            ? 'bg-amber-500/15 text-amber-500 border-amber-500/30' 
                            : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                    }`}
                    title={isSaved ? "Saved to your list" : "Save this opportunity"}
                >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
            </div>

            {/* Job Title */}
            <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight mb-3">
                {job.title}
            </h2>

            {/* Metadata Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-muted/40 border border-border text-[12px] font-semibold text-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-muted/40 border border-border text-[12px] font-semibold text-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {job.type}
                </span>
                {job.salary && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[12px] font-bold text-emerald-700 dark:text-emerald-400">
                        <Banknote className="w-3.5 h-3.5 text-emerald-500" />
                        {job.salary}
                    </span>
                )}
                {job.batch && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[12px] font-semibold text-amber-700 dark:text-amber-400">
                        <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                        {job.batch}
                    </span>
                )}
            </div>

            {/* Main Action CTAs */}
            <div className="flex items-center gap-2.5 mb-6 pb-6 border-b border-border">
                <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-[14px] shadow-sm transition-all duration-150 hover:-translate-y-0.5 group"
                >
                    <span>Apply on Official Portal</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <button
                    onClick={handleCopy}
                    className="px-3.5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground text-[13px] font-semibold transition-colors shrink-0"
                    title="Copy direct portal link"
                >
                    {isCopied ? (
                        <span className="flex items-center gap-1 text-emerald-500">
                            <Check className="w-4 h-4" /> Copied
                        </span>
                    ) : (
                        <span className="flex items-center gap-1.5">
                            <Share2 className="w-4 h-4" /> Share
                        </span>
                    )}
                </button>
            </div>

            {/* Scrollable details content */}
            <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-340px)] pr-1">
                {/* Role Overview */}
                <div>
                    <h4 className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Role Overview
                    </h4>
                    <p className="text-[13px] sm:text-[14px] text-muted-foreground leading-relaxed font-normal">
                        {job.description}
                    </p>
                </div>

                {/* Eligibility Criteria */}
                <div>
                    <h4 className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                        Eligibility & Requirements
                    </h4>
                    <ul className="space-y-2.5">
                        {job.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-[13px] text-foreground leading-relaxed">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Tech Stack Chips */}
                <div>
                    <h4 className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                        Relevant Skills & Stack
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5">
                        {job.tags.map((tag) => (
                            <span 
                                key={tag} 
                                className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Free Preparation Bridge */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Prepare for this role</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Sharpen your technical fundamentals before your assessment with Gnanadhan&apos;s free curriculum:
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                        {isJavaOrBackend && (
                            <Link 
                                href="/courses/java" 
                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline bg-card px-2.5 py-1 rounded-md border border-border"
                            >
                                <Coffee className="w-3 h-3 text-orange-500" /> Java Masterclass →
                            </Link>
                        )}
                        {isDsa && (
                            <Link 
                                href="/courses/dsa" 
                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline bg-card px-2.5 py-1 rounded-md border border-border"
                            >
                                <Layers className="w-3 h-3 text-pink-500" /> DSA Patterns →
                            </Link>
                        )}
                        {isSysDesign && (
                            <Link 
                                href="/courses/system-design" 
                                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline bg-card px-2.5 py-1 rounded-md border border-border"
                            >
                                <Network className="w-3 h-3 text-teal-500" /> System Design →
                            </Link>
                        )}
                        <Link 
                            href="/interview-prep" 
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline bg-card px-2.5 py-1 rounded-md border border-border"
                        >
                            Interview Prep Portal →
                        </Link>
                    </div>
                </div>

                {/* Source Verification Disclaimer */}
                <div className="flex items-start gap-2 text-[11px] text-muted-foreground pt-4 border-t border-border/60">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                        Verified listing sourced from public announcements. Always confirm deadline and eligibility directly on the company&apos;s official portal before submitting.
                    </span>
                </div>
            </div>
        </div>
    );
}
