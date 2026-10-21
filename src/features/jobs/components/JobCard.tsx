'use client';

import { 
    MapPin, Clock, ArrowUpRight, CheckCircle2, 
    Bookmark, GraduationCap, Banknote, Sparkles 
} from 'lucide-react';
import { CuratedJob } from '../types';

interface JobCardProps {
    job: CuratedJob;
    isSelected: boolean;
    onSelect: (job: CuratedJob) => void;
    isSaved: boolean;
    onToggleSave: (jobId: string, e: React.MouseEvent) => void;
}

const typeBadges: Record<string, { label: string; className: string }> = {
    'Full-time': {
        label: 'Full-time',
        className: 'bg-primary/10 text-primary border-primary/20',
    },
    'Internship': {
        label: 'Internship',
        className: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20',
    },
    'Off-Campus Drive': {
        label: 'Off-Campus Drive',
        className: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    },
};

const sourceBadges: Record<string, string> = {
    'LinkedIn': 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
    'Twitter/X': 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
    'Official Career Portal': 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/20',
    'Wellfound': 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
};

export function JobCard({ job, isSelected, onSelect, isSaved, onToggleSave }: JobCardProps) {
    const typeBadge = typeBadges[job.type] || typeBadges['Full-time'];
    const sourceClass = sourceBadges[job.source] || 'bg-muted/50 text-muted-foreground border-border';

    return (
        <div 
            onClick={() => onSelect(job)}
            className={`group rounded-2xl border transition-all duration-200 p-5 cursor-pointer text-left relative ${
                isSelected
                    ? 'border-primary ring-2 ring-primary/20 bg-primary/[0.03] shadow-md'
                    : 'border-border bg-card hover:border-primary/40 hover:shadow-xs'
            }`}
        >
            {/* Top row: Company avatar + name + badges + bookmark */}
            <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border ${job.companyColor || 'bg-primary/10 text-primary border-primary/20'}`}>
                        {job.company.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[13px] font-bold text-foreground truncate">{job.company}</span>
                            {job.verified && (
                                <span title="Verified link" className="inline-flex">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                </span>
                            )}
                            <span className={`inline-flex items-center px-2 py-0.2 rounded-full text-[10px] font-bold border ${sourceClass}`}>
                                {job.source}
                            </span>
                        </div>
                        <span className="text-[11px] text-muted-foreground">{job.postedAt}</span>
                    </div>
                </div>

                {/* Bookmark Button */}
                <button
                    onClick={(e) => onToggleSave(job.id, e)}
                    className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                        isSaved
                            ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                            : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                    }`}
                    title={isSaved ? "Saved" : "Save opportunity"}
                >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
            </div>

            {/* Role Title */}
            <h3 className="text-[16px] font-extrabold text-foreground tracking-tight leading-snug mb-2 group-hover:text-primary transition-colors">
                {job.title}
            </h3>

            {/* Meta tags: Batch, Location, Type */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground mb-3">
                <span className="flex items-center gap-1 bg-muted/40 px-2 py-0.5 rounded-md border border-border/60">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span className="font-medium text-foreground">{job.location}</span>
                </span>
                {job.batch && (
                    <span className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 text-amber-700 dark:text-amber-400 font-semibold">
                        <GraduationCap className="w-3 h-3 text-amber-500" />
                        <span>{job.batch}</span>
                    </span>
                )}
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border ${typeBadge.className}`}>
                    {typeBadge.label}
                </span>
            </div>

            {/* Bottom row: Salary + Tech Tags + Quick Apply */}
            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border/60">
                {job.salary ? (
                    <span className="flex items-center gap-1 text-[11px] font-black text-foreground font-mono">
                        <Banknote className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{job.salary}</span>
                    </span>
                ) : (
                    <div className="flex items-center gap-1">
                        {job.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[10px] font-medium text-muted-foreground bg-secondary px-1.5 py-0.5 rounded border border-border/50">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-[11px] font-bold shadow-2xs transition-all duration-150 hover:scale-102"
                >
                    <span>Apply ↗</span>
                </a>
            </div>
        </div>
    );
}
