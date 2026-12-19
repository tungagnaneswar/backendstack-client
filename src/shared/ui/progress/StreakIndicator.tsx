import React from 'react';
import { Flame } from 'lucide-react';

type StreakIndicatorProps = {
    currentStreak: number;
    thisWeek: boolean[]; // Array of 7 booleans (Mon-Sun)
};

export function StreakIndicator({ currentStreak, thisWeek }: StreakIndicatorProps) {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    
    return (
        <div className="bg-card p-6 rounded-2xl border border-border shadow-xs text-card-foreground">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20">
                    <Flame className="w-6 h-6 text-amber-500 fill-amber-500/20" />
                </div>
                <div>
                    <h3 className="text-xl font-black text-foreground leading-tight">{currentStreak} Day Streak</h3>
                    <p className="text-sm font-medium text-muted-foreground">You&apos;re on fire! Keep it up.</p>
                </div>
            </div>
            
            <div className="flex items-center justify-between gap-2">
                {days.map((day, idx) => {
                    const isActive = thisWeek[idx];
                    return (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isActive ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' : 'bg-muted text-muted-foreground'}`}>
                                {isActive ? <Flame className="w-4 h-4 fill-current" /> : day}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
