'use client';

import { useState, useEffect } from 'react';
import { dashboardService } from '../services/dashboardService';

export function DashboardPage() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const response = await dashboardService.getUserStats();
                const data = (response as any)?.data || response;
                setStats(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load dashboard');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    if (loading) return <div className="p-8">Loading...</div>;
    if (error) return <div className="p-8 text-red-600">Error: {error}</div>;

    return (
        <div className="container py-12">
            <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Stats cards go here */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2>Your Stats</h2>
                    <pre className="text-sm">{JSON.stringify(stats, null, 2)}</pre>
                </div>
            </div>
        </div>
    );
}
