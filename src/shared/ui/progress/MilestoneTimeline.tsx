import React from 'react';
import { Check, Lock, Play } from 'lucide-react';

export type TimelineItem = {
    id: string;
    title: string;
    description?: string;
    type: 'course' | 'project' | 'quiz';
    status: 'completed' | 'current' | 'locked';
};

type MilestoneTimelineProps = {
    items: TimelineItem[];
    onItemClick?: (id: string) => void;
};

export function MilestoneTimeline({ items, onItemClick }: MilestoneTimelineProps) {
    return (
        <div className="relative pl-6 sm:pl-8 py-4">
            {/* Vertical connecting line */}
            <div className="absolute left-[15px] sm:left-[23px] top-8 bottom-8 w-0.5 bg-border" />
            
            <div className="flex flex-col gap-8">
                {items.map((item, index) => {
                    const isCompleted = item.status === 'completed';
                    const isCurrent = item.status === 'current';
                    const isLocked = item.status === 'locked';
                    
                    return (
                        <div 
                            key={item.id} 
                            className={`relative flex items-start gap-4 sm:gap-6 ${isLocked ? 'opacity-60 grayscale' : ''} ${!isLocked && onItemClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}`}
                            onClick={() => {
                                if (!isLocked && onItemClick) {
                                    onItemClick(item.id);
                                }
                            }}
                        >
                            {/* Marker */}
                            <div className={`relative z-10 w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 border-[3px] bg-background transition-colors duration-300 ${
                                isCompleted ? 'border-emerald-500 text-emerald-500' :
                                isCurrent ? 'border-primary text-primary shadow-md shadow-primary/25' :
                                'border-border text-muted-foreground'
                            }`}>
                                {isCompleted && <Check className="w-4 h-4 sm:w-5 sm:h-5" />}
                                {isCurrent && <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />}
                                {isLocked && <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                            </div>

                            {/* Content */}
                            <div className={`flex-1 pt-1 sm:pt-2 pb-2 ${isCurrent ? 'bg-primary/5 -mx-4 -mt-3 sm:-mt-4 p-4 sm:p-5 rounded-2xl border border-primary/20' : ''}`}>
                                <div className="flex items-center gap-2 mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                    <span>Step {index + 1}</span>
                                    {item.type === 'project' && (
                                        <>
                                            <span className="w-1 h-1 rounded-full bg-border" />
                                            <span className="text-pink-500">Project</span>
                                        </>
                                    )}
                                </div>
                                <h4 className={`text-base sm:text-lg font-bold transition-colors ${
                                    isCurrent ? 'text-indigo-900 dark:text-indigo-200' : 'text-foreground'
                                }`}>
                                    {item.title}
                                </h4>
                                {item.description && (
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                        {item.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
