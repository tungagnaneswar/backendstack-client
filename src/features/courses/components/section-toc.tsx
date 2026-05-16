"use client";

import { Check, BookOpen } from "lucide-react";
import { SECTION_ICON_MAP } from "@/shared/constants/content";
import * as Icons from "lucide-react";
import type { ContentHeading } from "@/shared/types/content";

interface SectionTocProps {
  headings: ContentHeading[];
  activeSection: string;
  visitedSections: Set<string>;
  completionPercent: number;
  onSectionClick: (id: string) => void;
}

function getIcon(text: string): React.ElementType {
  const iconName = SECTION_ICON_MAP[text];
  if (iconName && iconName in Icons) {
    return Icons[iconName as keyof typeof Icons] as React.ElementType;
  }
  return BookOpen;
}

/**
 * Right sidebar â€” section-level table of contents with progress indicator.
 */
export function SectionToc({
  headings,
  activeSection,
  visitedSections,
  completionPercent,
  onSectionClick,
}: SectionTocProps) {
  // Only show h2 headings in the TOC
  const tocItems = headings.filter((h) => h.level === 2);

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-28">
        <div className="mb-8">
          <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-4">
            On this page
          </p>
          <nav className="space-y-0.5">
            {tocItems.map((heading) => {
              const Icon = getIcon(heading.text);
              const isVisited = visitedSections.has(heading.id);
              const isActive = activeSection === heading.id;

              return (
                <button
                  key={heading.id}
                  onClick={() => onSectionClick(heading.id)}
                  className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 group ${
                    isActive
                      ? "bg-violet-50 text-violet-700 font-semibold"
                      : isVisited
                        ? "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50"
                        : "text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-violet-500" : ""}`}
                  />
                  <span className="flex-1 truncate">{heading.text}</span>
                  {isVisited && !isActive && (
                    <Check className="w-3 h-3 text-emerald-500 shrink-0 opacity-70" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Progress indicator */}
        <div className="pt-6 border-t border-neutral-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
              Sections Read
            </span>
            <span className="text-[12px] font-semibold text-violet-600">
              {completionPercent}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-neutral-400">
            {visitedSections.size} / {tocItems.length} sections
          </p>
        </div>

        {/* Keyboard shortcut hint */}
        <div className="mt-6 pt-6 border-t border-neutral-100">
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            <span className="font-medium">Tip:</span> Use{" "}
            <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded text-[10px] font-mono border border-neutral-200">
              â†‘
            </kbd>{" "}
            <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded text-[10px] font-mono border border-neutral-200">
              â†“
            </kbd>{" "}
            to navigate sections
          </p>
        </div>
      </div>
    </aside>
  );
}

