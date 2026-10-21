import React from 'react';

type ProgressBarProps = {
    progress: number; // 0 to 100
    colorClass?: string;
    bgClass?: string;
    heightClass?: string;
    showLabel?: boolean;
    labelPosition?: 'top' | 'right' | 'bottom';
};

export function ProgressBar({
    progress,
    colorClass = "bg-indigo-600",
    bgClass = "bg-slate-100 dark:bg-muted",
    heightClass = "h-2",
    showLabel = false,
    labelPosition = 'top'
}: ProgressBarProps) {
    const clampedProgress = Math.min(100, Math.max(0, progress));

    return (
        <div className="w-full flex flex-col gap-1.5">
            {showLabel && labelPosition === 'top' && (
                <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground">{clampedProgress}%</span>
                </div>
            )}
            
            <div className="w-full flex items-center gap-3">
                <div className={`flex-grow ${bgClass} ${heightClass} rounded-full overflow-hidden`}>
                    <div 
                        className={`h-full ${colorClass} rounded-full transition-all duration-1000 ease-out`} 
                        style={{ width: `${clampedProgress}%` }} 
                    />
                </div>
                {showLabel && labelPosition === 'right' && (
                    <span className="text-xs font-bold text-foreground shrink-0 w-8 text-right">
                        {clampedProgress}%
                    </span>
                )}
            </div>

            {showLabel && labelPosition === 'bottom' && (
                <div className="flex justify-between items-center text-xs font-bold mt-1">
                    <span className="text-muted-foreground">Completed</span>
                    <span className="text-foreground">{clampedProgress}%</span>
                </div>
            )}
        </div>
    );
}
