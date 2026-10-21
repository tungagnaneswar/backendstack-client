'use client';

import React from 'react';
import { cn } from '@/shared/lib/utils';

interface SnakeBorderProps {
    className?: string;
    borderWidth?: number; // width in pixels
    duration?: number; // seconds per full loop
    borderRadius?: string; // Tailwind class, e.g. "rounded-2xl"
}

export function SnakeBorder({
    className,
    borderWidth = 2,
    duration = 5,
    borderRadius = 'rounded-2xl',
}: SnakeBorderProps) {
    return (
        <div
            className={cn(
                'pointer-events-none absolute inset-0 overflow-hidden',
                borderRadius,
                className
            )}
            style={{
                padding: `${borderWidth}px`,
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
            }}
            aria-hidden="true"
        >
            <div
                className="snake-border-rotating"
                style={{
                    animationDuration: `${duration}s`,
                }}
            />
        </div>
    );
}
