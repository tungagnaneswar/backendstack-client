"use client";

import { useState, useEffect } from "react";

function scrollToTop() {
  window.scrollTo({ top: 0 });
}

export function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const main = document.querySelector("main");
    let frame = 0;
    function update() {
      frame = 0;
      // Finish at the end of the lesson and keep floating controls off the footer.
      const bottom = main ? main.getBoundingClientRect().bottom + window.scrollY : document.documentElement.scrollHeight;
      const height = bottom - window.innerHeight;
      const reachedEnd = window.scrollY >= height;
      const percent = height > 0 ? Math.round(window.scrollY / height * 100) : 100;
      setProgress(Math.max(0, Math.min(100, percent)));
      setAtEnd(reachedEnd);
      setShowScrollTop(window.scrollY > 500 && !reachedEnd);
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
  return { progress, showScrollTop, scrollToTop, atEnd };
}
