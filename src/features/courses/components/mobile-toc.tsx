"use client";

import { motion, AnimatePresence } from "framer-motion";
import { List, X, Check, BookOpen } from "lucide-react";
import { SECTION_ICON_MAP } from "@/shared/constants/content";
import * as Icons from "lucide-react";
import type { ContentHeading } from "@/shared/types/content";

interface MobileTocProps {
  headings: ContentHeading[];
  activeSection: string;
  visitedSections: Set<string>;
  completionPercent: number;
  isOpen: boolean;
  onToggle: () => void;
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
 * Mobile table of contents â€” floating button + bottom sheet overlay.
 */
export function MobileToc({
  headings,
  activeSection,
  visitedSections,
  completionPercent,
  isOpen,
  onToggle,
  onSectionClick,
}: MobileTocProps) {
  const tocItems = headings.filter((h) => h.level === 2);

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={onToggle}
        className="fixed bottom-20 right-4 z-40 lg:hidden w-12 h-12 rounded-full bg-neutral-900 text-white shadow-xl flex items-center justify-center hover:bg-neutral-800 transition-colors"
        aria-label="Table of contents"
      >
        <List className="w-5 h-5" />
      </button>

      {/* Bottom sheet overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              onClick={onToggle}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 pb-10 max-h-[70vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">
                  On this page
                </p>
                <button
                  onClick={onToggle}
                  className="p-1 rounded-lg hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-4 h-4 text-neutral-400" />
                </button>
              </div>

              <nav className="space-y-1">
                {tocItems.map((heading) => {
                  const Icon = getIcon(heading.text);
                  const isVisited = visitedSections.has(heading.id);
                  const isActive = activeSection === heading.id;

                  return (
                    <button
                      key={heading.id}
                      onClick={() => onSectionClick(heading.id)}
                      className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-[14px] transition-all duration-200 ${
                        isActive
                          ? "bg-violet-50 text-violet-700 font-semibold"
                          : isVisited
                            ? "text-neutral-600 hover:bg-neutral-50"
                            : "text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="flex-1">{heading.text}</span>
                      {isVisited && !isActive && (
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Progress bar */}
              <div className="mt-4 pt-4 border-t border-neutral-100">
                <div className="flex items-center justify-between text-[12px] text-neutral-400">
                  <span>
                    {visitedSections.size} of {tocItems.length} sections read
                  </span>
                  <span className="font-semibold text-neutral-600">
                    {completionPercent}%
                  </span>
                </div>
                <div className="mt-2 w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full transition-all duration-500"
                    style={{ width: `${completionPercent}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

