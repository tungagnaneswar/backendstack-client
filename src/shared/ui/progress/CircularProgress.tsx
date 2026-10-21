import React from 'react';

type CircularProgressProps = {
    progress: number;
    size?: number;
    strokeWidth?: number;
    colorClass?: string;
    bgClass?: string;
    textClass?: string;
};

export function CircularProgress({
    progress,
    size = 120,
    strokeWidth = 10,
    colorClass = "text-indigo-600 dark:text-indigo-400",
    bgClass = "text-slate-100 dark:text-muted",
    textClass = "text-foreground font-bold"
}: CircularProgressProps) {
    const clampedProgress = Math.min(100, Math.max(0, progress));
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (clampedProgress / 100) * circumference;

    return (
        <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90" width={size} height={size}>
                {/* Background circle */}
                <circle
                    className={bgClass}
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                {/* Progress circle */}
                <circle
                    className={`${colorClass} transition-all duration-1000 ease-out`}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
                <span className={`text-xl ${textClass}`}>{clampedProgress}%</span>
            </div>
        </div>
    );
}
