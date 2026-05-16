import { useState, useEffect } from 'react';

export interface UserProgress {
  completedLessons: string[]; // Array of lesson slugs
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  badges: string[];
}

const INITIAL_PROGRESS: UserProgress = {
  completedLessons: [],
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  badges: [],
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('gnan_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      setProgress(parsed);
      checkStreak(parsed);
    }
    setIsLoaded(true);
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem('gnan_progress', JSON.stringify(newProgress));
  };

  const checkStreak = (current: UserProgress) => {
    if (!current.lastActiveDate) return;

    const lastDate = new Date(current.lastActiveDate);
    const today = new Date();
    
    // Reset time to midnight for comparison
    lastDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

    if (diffDays > 1) {
      // Streak broken
      saveProgress({ ...current, streak: 0 });
    }
  };

  const completeLesson = (courseSlug: string, lessonSlug: string) => {
    const lessonKey = `${courseSlug}/${lessonSlug}`;
    if (progress.completedLessons.includes(lessonKey)) return;

    const today = new Date().toISOString();
    let newStreak = progress.streak;

    if (!progress.lastActiveDate) {
      newStreak = 1;
    } else {
      const lastDate = new Date(progress.lastActiveDate);
      const todayDate = new Date();
      lastDate.setHours(0,0,0,0);
      todayDate.setHours(0,0,0,0);
      
      const diff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
      if (diff === 1) newStreak += 1;
      else if (diff > 1) newStreak = 1;
    }

    const newProgress: UserProgress = {
      ...progress,
      completedLessons: [...progress.completedLessons, lessonKey],
      xp: progress.xp + 50, // 50 XP per lesson
      streak: newStreak,
      lastActiveDate: today,
    };

    saveProgress(newProgress);
  };

  return {
    progress,
    isLoaded,
    completeLesson,
    isLessonCompleted: (course: string, lesson: string) => 
      progress.completedLessons.includes(`${course}/${lesson}`),
  };
}
