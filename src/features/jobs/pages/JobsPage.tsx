'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { 
    Sparkles, ArrowRight, Search, Briefcase, MapPin, 
    GraduationCap, CheckCircle2, ShieldCheck, Clock, 
    Send, BookOpen, Coffee, Layers, Network, Bookmark,
    X, Filter
} from 'lucide-react';
import { curatedJobs, curationPillars } from '../data/jobsData';
import { CuratedJob, JobCategory } from '../types';
import { JobCard } from '../components/JobCard';
import { JobDetailPane } from '../components/JobDetailPane';
import { SubmitJobLeadModal } from '../components/SubmitJobLeadModal';
import { Input } from '@/shared/ui/input';
import { EmptyState } from '@/shared/ui/empty-state';

export function JobsPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedLocation, setSelectedLocation] = useState<string>('All');
    const [selectedBatch, setSelectedBatch] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [onlySaved, setOnlySaved] = useState<boolean>(false);

    // Bookmarked jobs
    const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
    
    // Active job for Master-Detail inspection
    const [selectedJob, setSelectedJob] = useState<CuratedJob | null>(curatedJobs[0] || null);
    const [isMobileDetailOpen, setIsMobileDetailOpen] = useState<boolean>(false);

    const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);

    // Load saved bookmarks from localStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem('gnanadhan_saved_jobs');
            if (stored) {
                setSavedJobIds(JSON.parse(stored));
            }
        } catch {
            // Ignore storage errors
        }
    }, []);

    const handleToggleSave = (jobId: string, e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setSavedJobIds((prev) => {
            const next = prev.includes(jobId) 
                ? prev.filter(id => id !== jobId) 
                : [...prev, jobId];
            try {
                localStorage.setItem('gnanadhan_saved_jobs', JSON.stringify(next));
            } catch {
                // Ignore storage errors
            }
            return next;
        });
    };

    // Filtering logic
    const filteredJobs = useMemo(() => {
        return curatedJobs.filter((job) => {
            if (onlySaved && !savedJobIds.includes(job.id)) {
                return false;
            }

            const matchesCategory = 
                selectedCategory === 'All' ||
                (selectedCategory === 'Full-time' && job.type === 'Full-time') ||
                (selectedCategory === 'Internship' && job.type === 'Internship') ||
                (selectedCategory === 'Off-Campus Drive' && job.type === 'Off-Campus Drive') ||
                (selectedCategory === 'Remote' && job.location.toLowerCase().includes('remote'));

            const matchesLocation = 
                selectedLocation === 'All' || 
                (selectedLocation === 'Remote' && job.location.toLowerCase().includes('remote')) ||
                (selectedLocation === 'Bengaluru' && job.location.toLowerCase().includes('bengaluru')) ||
                (selectedLocation === 'Hyderabad' && job.location.toLowerCase().includes('hyderabad')) ||
                (selectedLocation === 'Pune' && job.location.toLowerCase().includes('pune'));

            const matchesBatch =
                selectedBatch === 'All' ||
                (selectedBatch === '2025' && (job.batch?.includes('2025') || job.experience.includes('2025'))) ||
                (selectedBatch === '2024' && (job.batch?.includes('2024') || job.experience.includes('2024'))) ||
                (selectedBatch === '2026' && (job.batch?.includes('2026') || job.experience.includes('2026')));

            const q = searchQuery.toLowerCase().trim();
            const matchesSearch = 
                !q ||
                job.company.toLowerCase().includes(q) ||
                job.title.toLowerCase().includes(q) ||
                job.description.toLowerCase().includes(q) ||
                job.tags.some((t) => t.toLowerCase().includes(q)) ||
                job.location.toLowerCase().includes(q);

            return matchesCategory && matchesLocation && matchesBatch && matchesSearch;
        });
    }, [selectedCategory, selectedLocation, selectedBatch, searchQuery, onlySaved, savedJobIds]);

    // Keep selected job in sync if filter changes
    useEffect(() => {
        if (filteredJobs.length > 0) {
            if (!selectedJob || !filteredJobs.some(j => j.id === selectedJob.id)) {
                setSelectedJob(filteredJobs[0]);
            }
        } else {
            setSelectedJob(null);
        }
    }, [filteredJobs, selectedJob]);

    const handleSelectJob = (job: CuratedJob) => {
        setSelectedJob(job);
        // Open drawer on mobile screens
        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
            setIsMobileDetailOpen(true);
        }
    };

    const resetFilters = () => {
        setSelectedCategory('All');
        setSelectedLocation('All');
        setSelectedBatch('All');
        setSearchQuery('');
        setOnlySaved(false);
    };

    const hasActiveFilters = selectedCategory !== 'All' || selectedLocation !== 'All' || selectedBatch !== 'All' || searchQuery !== '' || onlySaved;

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            {/* ── Compact Header ────────────────────────────────────────────── */}
            <section className="pt-20 md:pt-24 pb-8 relative overflow-hidden border-b border-border/60 bg-muted/10">
                <div className="container-page">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[12px] font-semibold text-primary mb-3 shadow-xs">
                                <Sparkles className="w-3.5 h-3.5 text-primary" />
                                <span>Curated Tech Hiring · Sourced from LinkedIn & Twitter/X</span>
                            </div>
                            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-foreground tracking-tight leading-tight">
                                Tech Jobs & Off-Campus Drives
                            </h1>
                            <p className="text-sm text-muted-foreground mt-2 max-w-xl font-normal leading-relaxed">
                                Direct external links to official company portals. Scouted daily so you never miss an active hiring drive.
                            </p>
                        </div>

                        {/* Quick Stats & Submit Button */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                            <button
                                onClick={() => setIsSubmitModalOpen(true)}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-[13px] shadow-xs transition-all duration-150 hover:-translate-y-0.5"
                            >
                                <Send className="w-4 h-4" />
                                <span>Submit a Hiring Lead</span>
                            </button>
                        </div>
                    </div>

                    {/* Trust Highlights Row */}
                    <div className="flex flex-wrap items-center gap-6 text-[12px] text-muted-foreground pt-5 mt-6 border-t border-border/60">
                        <span className="flex items-center gap-1.5 font-medium">
                            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                            100% Direct Official Links
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                            <GraduationCap className="w-4 h-4 text-primary shrink-0" />
                            Batch-Specific (2024 / 2025 / 2026)
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                            <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                            Updated Daily
                        </span>
                    </div>
                </div>
            </section>

            {/* ── Main Workspace: Filters & Master-Detail Feed ────────────────── */}
            <div className="container-page pt-6">
                {/* Unified Search & Filter Toolbar */}
                <div className="bg-card border border-border rounded-2xl p-4 mb-6 shadow-xs space-y-3">
                    {/* Search row */}
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1 flex items-center bg-background border border-border rounded-xl focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 transition-all">
                            <Search className="absolute left-3.5 w-4 h-4 text-muted-foreground pointer-events-none" />
                            <Input
                                type="text"
                                placeholder="Search by role, company, or tech stack (e.g. SDE 1, Amazon, React, Java)..."
                                className="border-0 shadow-none focus-visible:ring-0 pl-10 pr-9 py-2.5 h-auto text-[13px] rounded-xl bg-transparent w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search curated jobs"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 p-1 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>

                        {hasActiveFilters && (
                            <button
                                onClick={resetFilters}
                                className="px-3.5 py-2.5 rounded-xl border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-semibold shrink-0 transition-colors"
                            >
                                Reset Filters
                            </button>
                        )}
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60">
                        {/* Quick filter chips */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {[
                                { key: 'All', label: 'All Jobs' },
                                { key: '2025', label: '🎯 2025 Batch', isBatch: true },
                                { key: '2024', label: '🎓 2024 Batch', isBatch: true },
                                { key: 'Internship', label: '💼 Internships', isCat: true },
                                { key: 'Off-Campus Drive', label: '🏢 Off-Campus', isCat: true },
                                { key: 'Remote', label: '🌐 Remote', isCat: true },
                            ].map((pill) => {
                                const isActive = pill.isBatch 
                                    ? selectedBatch === pill.key 
                                    : pill.isCat 
                                        ? selectedCategory === pill.key 
                                        : (selectedCategory === 'All' && selectedBatch === 'All' && !onlySaved);

                                const handleClick = () => {
                                    if (pill.isBatch) {
                                        setSelectedBatch(selectedBatch === pill.key ? 'All' : pill.key);
                                    } else if (pill.isCat) {
                                        setSelectedCategory(selectedCategory === pill.key ? 'All' : pill.key);
                                    } else {
                                        setSelectedCategory('All');
                                        setSelectedBatch('All');
                                        setOnlySaved(false);
                                    }
                                };

                                return (
                                    <button
                                        key={pill.label}
                                        onClick={handleClick}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                                            isActive
                                                ? 'bg-primary text-primary-foreground shadow-2xs'
                                                : 'bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/50'
                                        }`}
                                    >
                                        {pill.label}
                                    </button>
                                );
                            })}

                            {/* Saved Tab */}
                            <button
                                onClick={() => setOnlySaved(!onlySaved)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 inline-flex items-center gap-1.5 ${
                                    onlySaved
                                        ? 'bg-amber-500 text-amber-950 font-bold shadow-2xs'
                                        : 'bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/50'
                                }`}
                            >
                                <Bookmark className={`w-3.5 h-3.5 ${onlySaved ? 'fill-current' : ''}`} />
                                <span>Saved ({savedJobIds.length})</span>
                            </button>
                        </div>

                        {/* Location Dropdown / Pills */}
                        <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                                City:
                            </span>
                            {['All', 'Bengaluru', 'Hyderabad', 'Pune'].map((loc) => (
                                <button
                                    key={loc}
                                    onClick={() => setSelectedLocation(loc)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                                        selectedLocation === loc
                                            ? 'bg-secondary text-foreground font-bold border border-border'
                                            : 'text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {loc}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Master-Detail Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Column: Fast-Scan Job Feed */}
                    <div className="lg:col-span-6 xl:col-span-6 space-y-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground px-1 pb-1">
                            <span className="font-semibold text-foreground">
                                {filteredJobs.length} {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'} found
                            </span>
                            <span>Click any card to inspect full criteria</span>
                        </div>

                        {filteredJobs.length > 0 ? (
                            filteredJobs.map((job) => (
                                <JobCard
                                    key={job.id}
                                    job={job}
                                    isSelected={selectedJob?.id === job.id}
                                    onSelect={handleSelectJob}
                                    isSaved={savedJobIds.includes(job.id)}
                                    onToggleSave={handleToggleSave}
                                />
                            ))
                        ) : (
                            <div className="py-16 text-center bg-card rounded-2xl border border-border p-8">
                                <EmptyState
                                    icon={Briefcase}
                                    title="No matching opportunities"
                                    description="Try clearing your batch or location filters to see all active listings."
                                />
                                <button
                                    onClick={resetFilters}
                                    className="mt-4 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right Column (Desktop Sticky): Job Detail Pane */}
                    <div className="hidden lg:block lg:col-span-6 xl:col-span-6 sticky top-24">
                        <JobDetailPane
                            job={selectedJob}
                            isSaved={selectedJob ? savedJobIds.includes(selectedJob.id) : false}
                            onToggleSave={handleToggleSave}
                        />
                    </div>
                </div>
            </div>

            {/* Mobile Slide-Over Modal for Job Details */}
            {isMobileDetailOpen && selectedJob && (
                <div className="lg:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
                    <div className="relative w-full max-w-xl max-h-[90vh] bg-card border border-border rounded-t-3xl sm:rounded-2xl p-4 overflow-y-auto shadow-2xl">
                        <JobDetailPane
                            job={selectedJob}
                            isSaved={savedJobIds.includes(selectedJob.id)}
                            onToggleSave={handleToggleSave}
                            onCloseMobile={() => setIsMobileDetailOpen(false)}
                        />
                    </div>
                </div>
            )}

            {/* ── Prepare Before You Apply Section ───────────────────────────── */}
            <section className="section-padding border-t border-border mt-16">
                <div className="container-page max-w-5xl">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary mb-3">
                            <BookOpen className="w-3.5 h-3.5" /> Free Interview Prep
                        </span>
                        <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                            Prepare before you apply
                        </h2>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                            Clear technical coding assessments and machine-coding rounds with Gnanadhan&apos;s 100% free curriculum.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <Link
                            href="/courses/java"
                            className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
                        >
                            <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-4">
                                <Coffee className="w-5 h-5" />
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                Java Masterclass
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Master OOP, Collections, Concurrency, and Spring Boot to ace backend interviews at Amazon, Oracle, and Swiggy.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Start Java Track</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        <Link
                            href="/courses/dsa"
                            className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
                        >
                            <div className="w-11 h-11 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-4">
                                <Layers className="w-5 h-5" />
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                Data Structures & Algorithms
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Practice Two Pointers, Sliding Window, Trees, and DP patterns frequently tested in online coding assessments.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Start DSA Track</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                        <Link
                            href="/courses/system-design"
                            className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
                        >
                            <div className="w-11 h-11 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4">
                                <Network className="w-5 h-5" />
                            </div>
                            <h3 className="text-[16px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                System Design Fundamentals
                            </h3>
                            <p className="text-[13px] text-muted-foreground leading-relaxed flex-1">
                                Learn caching, load balancers, database sharding, and real-world architectures tested in SDE-1 and SDE-2 rounds.
                            </p>
                            <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-[12px] font-bold text-primary">
                                <span>Start System Design</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Submit Modal ──────────────────────────────────────────────── */}
            <SubmitJobLeadModal
                isOpen={isSubmitModalOpen}
                onClose={() => setIsSubmitModalOpen(false)}
            />
        </main>
    );
}
