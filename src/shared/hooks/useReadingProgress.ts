"use client";

import { useState, useEffect } from "react";

function scrollToTop() {
  window.scrollTo({ top: 0 });
}

export function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const percent = height > 0 ? Math.round(window.scrollY / height * 100) : 0;
      setProgress(Math.max(0, Math.min(100, percent)));
      setShowScrollTop(window.scrollY > 500);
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
  }, []);
  return { progress, showScrollTop, scrollToTop };
}
