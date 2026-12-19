"use client";

import { useCallback, useEffect, useState } from "react";

export function useScrollSpy(sectionIds: string[]) {
  const [activeSection, setActive] = useState(sectionIds[0] ?? "");
  const [visitedSections, setVisited] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Both lesson formats render headings in reading order with stable IDs.
    const headings = sectionIds.map(id => document.getElementById(id)).filter(el => el !== null);
    let frame = 0;
    let current = "";
    function update() {
      frame = 0;
      let visible = headings[0];
      for (const el of headings) {
        if (el.getBoundingClientRect().top > 160) break;
        visible = el;
      }
      if (!visible || current === visible.id) return;
      const id = visible.id;
      current = id;
      setActive(id);
      setVisited(prev => prev.has(id) ? prev : new Set(prev).add(id));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) window.scrollTo({ top: window.scrollY + element.getBoundingClientRect().top - 116 });
  }, []);

  return {
    activeSection, visitedSections, scrollToSection,
    completionPercent: sectionIds.length ? Math.round(visitedSections.size / sectionIds.length * 100) : 0,
  };
}
