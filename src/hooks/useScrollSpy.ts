"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseScrollSpyOptions {
  /** Offset from top of viewport in pixels */
  offset?: number;
}

/**
 * Track which section is currently in view and which have been visited.
 */
export function useScrollSpy(
  sectionIds: string[],
  options: UseScrollSpyOptions = {}
) {
  const { offset = 160 } = options;
  const [activeSection, setActiveSection] = useState(sectionIds[0] || "");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const registerRef = useCallback(
    (id: string) => (el: HTMLElement | null) => {
      sectionRefs.current[id] = el;
    },
    []
  );

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;

    const offsets = sectionIds
      .map((id) => ({
        id,
        top: sectionRefs.current[id]?.offsetTop || 0,
      }))
      .sort((a, b) => a.top - b.top);

    for (let i = offsets.length - 1; i >= 0; i--) {
      if (scrollY >= offsets[i].top - offset) {
        setActiveSection(offsets[i].id);
        setVisitedSections((prev) => new Set([...prev, offsets[i].id]));
        break;
      }
    }
  }, [sectionIds, offset]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToSection = useCallback((id: string) => {
    const el = sectionRefs.current[id];
    if (el) {
      window.scrollTo({ top: el.offsetTop - 120, behavior: "smooth" });
    }
  }, []);

  return {
    activeSection,
    visitedSections,
    registerRef,
    scrollToSection,
    completionPercent: sectionIds.length
      ? Math.round((visitedSections.size / sectionIds.length) * 100)
      : 0,
  };
}
