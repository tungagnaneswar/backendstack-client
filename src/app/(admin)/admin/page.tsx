'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
    Gift,
    Copy,
    Check,
    ExternalLink,
    RefreshCw,
    AlertCircle,
    MessageSquare,
    CheckCircle2,
    Clock,
    Search,
    Filter,
    ShieldCheck,
    ArrowUpRight,
    Users,
    KeyRound,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/shared/context/AuthContext';

interface GiftCard {
    id: string;
    code: string;
    amount: number | null;
    donor_email: string | null;
    donor_name: string | null;
    note: string | null;
    status: 'pending' | 'redeemed' | 'invalid';
    redeemed_at: string | null;
    created_at: string;
}

interface FeedbackItem {
    id: string;
    email: string | null;
    feedback: string;
    category: string;
    status: string;
    created_at: string;
}

interface Stats {
    total: number;
    pending: number;
    redeemed: number;
}

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<'giftcards' | 'feedback'>('giftcards');
    const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'redeemed'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    
    // Data states
    const [giftCards, setGiftCards] = useState<GiftCard[]>([]);
    const [stats, setStats] = useState<Stats>({ total: 0, pending: 0, redeemed: 0 });
    const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
    const [adminKey, setAdminKey] = useState<string>('gnanadhan-admin-2026');
    const [mounted, setMounted] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const { user, logout } = useAuth();

    useEffect(() => {
        setMounted(true);
    }, []);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    // Robust fetch helper with fallback to Next.js /api rewrite proxy
    const safeFetch = useCallback(async (path: string, options: RequestInit = {}) => {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string> || {}),
        };
        if (adminKey) {
            headers['x-admin-key'] = adminKey;
        }

        const fetchOptions: RequestInit = {
            ...options,
            headers,
            credentials: 'include',
        };

        // Try primary apiUrl first
        try {
            const res = await fetch(`${apiUrl}${path}`, fetchOptions);
            const data = await res.json();
            if (res.ok && data.success) return data;
            if (!res.ok && data.error) throw new Error(data.error);
        } catch (primaryErr) {
            // If primary failed due to network / CORS, fallback to relative /api proxy
            try {
                const fallbackRes = await fetch(`/api${path}`, fetchOptions);
                const fallbackData = await fallbackRes.json();
                if (fallbackRes.ok && fallbackData.success) return fallbackData;
                if (!fallbackRes.ok && fallbackData.error) throw new Error(fallbackData.error);
            } catch (_) {
                throw primaryErr;
            }
        }
    }, [apiUrl, adminKey]);

    // Fetch Gift Cards
    const fetchGiftCards = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await safeFetch('/support/gift-cards');
            if (data?.data) {
                setGiftCards(data.data.giftCards || []);
                setStats(data.data.stats || { total: 0, pending: 0, redeemed: 0 });
                setLastRefreshed(new Date());
            }
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Network error loading data.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    }, [safeFetch]);

    // Fetch Feedback
    const fetchFeedback = useCallback(async () => {
        try {
            const data = await safeFetch('/support/feedback');
            if (data?.data) {
                setFeedbackList(data.data.feedback || []);
            }
        } catch (_) {
            // Retain existing feedback if error
        }
    }, [safeFetch]);

    useEffect(() => {
        fetchGiftCards();
        fetchFeedback();
    }, [fetchGiftCards, fetchFeedback]);

    // Copy Voucher Code to Clipboard
    const handleCopyCode = (id: string, code: string) => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(code);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2000);
        }
    };

    // Toggle Redeem Status
    const handleToggleStatus = async (card: GiftCard) => {
        const newStatus = card.status === 'redeemed' ? 'pending' : 'redeemed';
        setUpdatingId(card.id);

        try {
            const data = await safeFetch(`/support/gift-cards/${card.id}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: newStatus }),
            });

            if (!data?.success) {
                throw new Error(data?.error || 'Failed to update status.');
            }

            // Optimistic update
            setGiftCards((prev) =>
                prev.map((item) =>
                    item.id === card.id
                        ? { ...item, status: newStatus, redeemed_at: newStatus === 'redeemed' ? new Date().toISOString() : null }
                        : item
                )
            );

            // Update stats
            setStats((prev) => ({
                ...prev,
                pending: newStatus === 'redeemed' ? Math.max(0, prev.pending - 1) : prev.pending + 1,
                redeemed: newStatus === 'redeemed' ? prev.redeemed + 1 : Math.max(0, prev.redeemed - 1),
            }));
        } catch (err: unknown) {
            alert(err instanceof Error ? err.message : 'Error updating status');
        } finally {
            setUpdatingId(null);
        }
    };

    // Filter gift cards by status and search query
    const filteredGiftCards = giftCards.filter((card) => {
        if (statusFilter !== 'all' && card.status !== statusFilter) {
            return false;
        }
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            const matchesCode = card.code.toLowerCase().includes(query);
            const matchesEmail = card.donor_email?.toLowerCase().includes(query);
            const matchesNote = card.note?.toLowerCase().includes(query);
            return matchesCode || matchesEmail || matchesNote;
        }
        return true;
    });

    const formatDate = (dateStr: string) => {
        try {
            const d = new Date(dateStr);
            return d.toLocaleString('en-IN', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch (_) {
            return dateStr;
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            {/* Top Bar */}
            <div className="border-b border-border bg-card/60 backdrop-blur-md sticky top-0 z-30">
                <div className="container-page max-w-7xl mx-auto py-4 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-black text-foreground tracking-tight">Admin Console</h1>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold border border-emerald-500/20">
                                    Live
                                </span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Gnanadhan Community Sponsorships & Feedback Hub
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        {/* Direct Amazon Claim Link */}
                        <a
                            href="https://www.amazon.in/gc/redeem"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-xs transition-colors"
                        >
                            <span>Open Amazon.in Redeem Portal</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        {/* Manual Refresh */}
                        <button
                            type="button"
                            onClick={() => {
                                fetchGiftCards();
                                fetchFeedback();
                            }}
                            disabled={loading}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                            <span>Refresh</span>
                        </button>

                        {/* Public Support Link */}
                        <Link
                            href="/support"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card hover:bg-muted text-muted-foreground hover:text-foreground font-medium text-xs border border-border transition-colors"
                        >
                            <span>View /support page</span>
                            <ExternalLink className="w-3 h-3" />
                        </Link>

                        {/* Logged in Admin Indicator */}
                        {mounted && user && (
                            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-muted/60 border border-border text-[11px] text-muted-foreground font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                <span className="truncate max-w-[140px] font-mono text-foreground">{user.email}</span>
                            </div>
                        )}

                        {/* Logout Button */}
                        <button
                            type="button"
                            onClick={async () => {
                                setIsLoggingOut(true);
                                await logout();
                            }}
                            disabled={isLoggingOut}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs border border-rose-500/25 transition-colors disabled:opacity-50"
                            title="Sign out of Admin Console"
                        >
                            <LogOut className={`w-3.5 h-3.5 ${isLoggingOut ? 'animate-spin' : ''}`} />
                            <span>{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="container-page max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
                {/* ── KPI Summary Cards ─────────────────────────────────────── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {/* Total Vouchers */}
                    <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
                        <div className="flex items-center justify-between text-muted-foreground mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider">Total Received</span>
                            <Gift className="w-4 h-4 text-primary" />
                        </div>
                        <div className="text-3xl font-black text-foreground">{stats.total}</div>
                        <div className="text-[11px] text-muted-foreground mt-1">Amazon Gift Card codes</div>
                    </div>

                    {/* Pending to Claim */}
                    <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 shadow-xs relative overflow-hidden">
                        <div className="flex items-center justify-between text-amber-800 dark:text-amber-400 mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider">Unclaimed / Pending</span>
                            <Clock className="w-4 h-4 text-amber-500" />
                        </div>
                        <div className="text-3xl font-black text-amber-900 dark:text-amber-300">{stats.pending}</div>
                        <div className="text-[11px] text-amber-700/80 dark:text-amber-400/80 mt-1">
                            {stats.pending > 0 ? 'Ready to add to Amazon balance' : 'All codes claimed'}
                        </div>
                    </div>

                    {/* Redeemed */}
                    <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
                        <div className="flex items-center justify-between text-muted-foreground mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider">Redeemed</span>
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        </div>
                        <div className="text-3xl font-black text-foreground">{stats.redeemed}</div>
                        <div className="text-[11px] text-muted-foreground mt-1">Successfully claimed vouchers</div>
                    </div>

                    {/* Community Feedback Notes */}
                    <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
                        <div className="flex items-center justify-between text-muted-foreground mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider">Topic Requests</span>
                            <MessageSquare className="w-4 h-4 text-purple-500" />
                        </div>
                        <div className="text-3xl font-black text-foreground">{feedbackList.length}</div>
                        <div className="text-[11px] text-muted-foreground mt-1">Course requests & ideas</div>
                    </div>
                </div>

                {/* ── Main Tab Navigation ───────────────────────────────────── */}
                <div className="flex items-center justify-between border-b border-border pb-4 flex-wrap gap-4">
                    <div className="inline-flex p-1 bg-muted/60 border border-border rounded-xl">
                        <button
                            type="button"
                            onClick={() => setActiveTab('giftcards')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-2 ${
                                activeTab === 'giftcards'
                                    ? 'bg-primary text-primary-foreground shadow-2xs'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <Gift className="w-3.5 h-3.5" />
                            <span>Amazon Gift Cards ({stats.total})</span>
                            {stats.pending > 0 && (
                                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-amber-950 font-black text-[10px]">
                                    {stats.pending}
                                </span>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('feedback')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-2 ${
                                activeTab === 'feedback'
                                    ? 'bg-primary text-primary-foreground shadow-2xs'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Community Feedback ({feedbackList.length})</span>
                        </button>
                    </div>

                    <div className="text-[11px] text-muted-foreground flex items-center gap-2">
                        <span suppressHydrationWarning>
                            Last updated: {mounted ? lastRefreshed.toLocaleTimeString() : '...'}
                        </span>
                    </div>
                </div>

                {/* ── Error Banner ──────────────────────────────────────────── */}
                {error && (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{error}</span>
                        </div>
                        <button
                            onClick={fetchGiftCards}
                            className="px-2.5 py-1 rounded-md bg-rose-500 text-white font-bold text-[11px]"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* ── TAB 1: Amazon Gift Cards ───────────────────────────────── */}
                {activeTab === 'giftcards' && (
                    <div className="space-y-4">
                        {/* Filters & Search */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card p-3 rounded-2xl border border-border">
                            {/* Search */}
                            <div className="relative flex-1">
                                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="text"
                                    placeholder="Search by code, donor email, or note..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-border bg-background text-foreground focus:outline-hidden focus:border-primary"
                                />
                            </div>

                            {/* Filter Chips */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                <Filter className="w-3.5 h-3.5 text-muted-foreground mr-1" />
                                {(['all', 'pending', 'redeemed'] as const).map((status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setStatusFilter(status)}
                                        className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                                            statusFilter === status
                                                ? 'bg-primary text-primary-foreground'
                                                : 'text-muted-foreground hover:bg-muted'
                                        }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Gift Cards Table / Cards */}
                        {loading && giftCards.length === 0 ? (
                            <div className="p-12 text-center text-muted-foreground text-xs rounded-2xl border border-border bg-card">
                                <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-primary" />
                                <span>Loading gift card submissions...</span>
                            </div>
                        ) : filteredGiftCards.length === 0 ? (
                            <div className="p-12 text-center text-muted-foreground rounded-2xl border border-border bg-card space-y-2">
                                <Gift className="w-8 h-8 mx-auto text-muted-foreground/60 mb-2" />
                                <div className="text-sm font-bold text-foreground">No gift cards found</div>
                                <p className="text-xs max-w-sm mx-auto">
                                    {searchQuery || statusFilter !== 'all'
                                        ? 'No gift cards match your current search or status filter.'
                                        : 'When supporters enter a claim code on the Support page, it will appear here immediately.'}
                                </p>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse text-xs">
                                        <thead>
                                            <tr className="border-b border-border bg-muted/40 text-muted-foreground font-semibold">
                                                <th className="py-3.5 px-4">Voucher Claim Code</th>
                                                <th className="py-3.5 px-4">Status</th>
                                                <th className="py-3.5 px-4">Donor / Note</th>
                                                <th className="py-3.5 px-4">Submitted At</th>
                                                <th className="py-3.5 px-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border/60">
                                            {filteredGiftCards.map((card) => {
                                                const isRedeemed = card.status === 'redeemed';
                                                const isUpdating = updatingId === card.id;

                                                return (
                                                    <tr
                                                        key={card.id}
                                                        className={`hover:bg-muted/20 transition-colors ${
                                                            isRedeemed ? 'opacity-85' : 'bg-amber-500/5'
                                                        }`}
                                                    >
                                                        {/* Code & Copy */}
                                                        <td className="py-3.5 px-4">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-mono text-sm font-bold tracking-wider text-foreground select-all bg-muted/60 px-2 py-1 rounded-lg border border-border/80">
                                                                    {card.code}
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleCopyCode(card.id, card.code)}
                                                                    className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
                                                                    title="Copy claim code"
                                                                >
                                                                    {copiedId === card.id ? (
                                                                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                                                                    ) : (
                                                                        <Copy className="w-3.5 h-3.5" />
                                                                    )}
                                                                </button>
                                                                {copiedId === card.id && (
                                                                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                                                                        Copied!
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </td>

                                                        {/* Status Badge */}
                                                        <td className="py-3.5 px-4">
                                                            {isRedeemed ? (
                                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] border border-emerald-500/20">
                                                                    <Check className="w-3 h-3" />
                                                                    <span>Redeemed</span>
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 font-bold text-[11px] border border-amber-500/30">
                                                                    <Clock className="w-3 h-3" />
                                                                    <span>Pending Claim</span>
                                                                </span>
                                                            )}
                                                        </td>

                                                        {/* Donor / Note */}
                                                        <td className="py-3.5 px-4 max-w-xs">
                                                            <div>
                                                                {card.donor_email ? (
                                                                    <span className="font-semibold text-foreground block truncate">
                                                                        {card.donor_email}
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-muted-foreground italic">Anonymous donor</span>
                                                                )}
                                                                {card.note && (
                                                                    <span className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                                                                        &ldquo;{card.note}&rdquo;
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </td>

                                                        {/* Submitted At */}
                                                        <td className="py-3.5 px-4 text-muted-foreground whitespace-nowrap" suppressHydrationWarning>
                                                            <div>{mounted ? formatDate(card.created_at) : ''}</div>
                                                            {card.redeemed_at && (
                                                                <div className="text-[10px] text-emerald-600 dark:text-emerald-400">
                                                                    Claimed: {mounted ? formatDate(card.redeemed_at) : ''}
                                                                </div>
                                                            )}
                                                        </td>

                                                        {/* Action: Toggle Redeemed */}
                                                        <td className="py-3.5 px-4 text-right">
                                                            <button
                                                                type="button"
                                                                disabled={isUpdating}
                                                                onClick={() => handleToggleStatus(card)}
                                                                className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-colors shrink-0 disabled:opacity-50 ${
                                                                    isRedeemed
                                                                        ? 'bg-muted hover:bg-muted/80 text-muted-foreground'
                                                                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs'
                                                                }`}
                                                            >
                                                                {isUpdating
                                                                    ? 'Saving...'
                                                                    : isRedeemed
                                                                    ? 'Revert to Pending'
                                                                    : 'Mark as Redeemed'}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ── TAB 2: Community Feedback ──────────────────────────────── */}
                {activeTab === 'feedback' && (
                    <div className="space-y-4">
                        {feedbackList.length === 0 ? (
                            <div className="p-12 text-center text-muted-foreground rounded-2xl border border-border bg-card">
                                <MessageSquare className="w-8 h-8 mx-auto text-muted-foreground/60 mb-2" />
                                <div className="text-sm font-bold text-foreground">No community feedback yet</div>
                                <p className="text-xs max-w-sm mx-auto mt-1">
                                    Notes and topic requests submitted via the feedback box on the Support page will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {feedbackList.map((item) => (
                                    <div
                                        key={item.id}
                                        className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors shadow-xs flex flex-col justify-between"
                                    >
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span className="font-semibold text-foreground">
                                                    {item.email || 'Anonymous Learner'}
                                                </span>
                                                <span suppressHydrationWarning>{mounted ? formatDate(item.created_at) : ''}</span>
                                            </div>
                                            <p className="text-xs text-foreground/90 leading-relaxed font-normal whitespace-pre-wrap">
                                                {item.feedback}
                                            </p>
                                        </div>
                                        <div className="pt-3 mt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                                            <span className="capitalize px-2 py-0.5 rounded-md bg-muted font-medium">
                                                Category: {item.category || 'General'}
                                            </span>
                                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                                ✓ Received
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}
