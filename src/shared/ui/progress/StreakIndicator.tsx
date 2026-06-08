import React from 'react';
import { Flame } from 'lucide-react';

type StreakIndicatorProps = {
    currentStreak: number;
    thisWeek: boolean[]; // Array of 7 booleans (Mon-Sun)
};

export function StreakIndicator({ currentStreak, thisWeek }: StreakIndicatorProps) {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
                    <Flame className="w-7 h-7 text-amber-500 fill-amber-500/20" />
                </div>
                <div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{currentStreak} Day Streak</h3>
                    <p className="text-sm font-semibold text-slate-500">You're on fire! Keep it up.</p>
                </div>
            </div>
            
            <div className="flex items-center justify-between gap-2">
                {days.map((day, idx) => {
                    const isActive = thisWeek[idx];
                    return (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isActive ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' : 'bg-slate-100 text-slate-400'}`}>
                                {isActive ? <Flame className="w-4 h-4 fill-current" /> : day}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
