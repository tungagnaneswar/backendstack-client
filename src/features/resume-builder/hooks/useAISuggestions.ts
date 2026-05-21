"use client";

/* ═══════ AI Suggestions Hook — Client-side with Server Fallback ═══════ */
import { useState, useCallback, useRef } from "react";
import type { AISuggestionType, SummaryTone } from "../types/resume";
import { getSummaryTemplate, getRelatedSkillSuggestions, getCourseworkSuggestions } from "../utils/aiTemplates";

interface AISuggestionsResult {
  suggestions: string[];
  isLoading: boolean;
  error: string | null;
  fetchSuggestions: () => Promise<void>;
  clearSuggestions: () => void;
}

interface SuggestionContext {
  type: AISuggestionType;
  role?: string;
  company?: string;
  skills?: string[];
  field?: string;
  tone?: SummaryTone;
  currentText?: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Simple in-memory cache
const suggestionCache = new Map<string, string[]>();

function getCacheKey(ctx: SuggestionContext): string {
  return JSON.stringify(ctx);
}

/**
 * Reusable AI suggestions hook.
 * Tries server AI first, falls back to local templates.
 */
export function useAISuggestions(context: SuggestionContext): AISuggestionsResult {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchSuggestions = useCallback(async () => {
    // Check cache first
    const cacheKey = getCacheKey(context);
    const cached = suggestionCache.get(cacheKey);
    if (cached) {
      setSuggestions(cached);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Cancel any in-flight request
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    try {
      // Try server AI endpoint
      const response = await fetch(`${API_URL}/resume/suggest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(context),
        signal: abortRef.current.signal,
      });

      if (response.ok) {
        const data = await response.json();
        if (data.suggestions && data.suggestions.length > 0) {
          suggestionCache.set(cacheKey, data.suggestions);
          setSuggestions(data.suggestions);
          setIsLoading(false);
          return;
        }
      }

      // If server returns non-ok or empty, fall through to local
      throw new Error("Server unavailable");
    } catch (err: unknown) {
      // If aborted, do nothing
      if (err instanceof DOMException && err.name === "AbortError") {
        setIsLoading(false);
        return;
      }

      // Fall back to local templates
      const localSuggestions = getLocalSuggestions(context);
      suggestionCache.set(cacheKey, localSuggestions);
      setSuggestions(localSuggestions);
      setError(null); // Don't show error for graceful fallback
    } finally {
      setIsLoading(false);
    }
  }, [context]);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
    setError(null);
  }, []);

  return { suggestions, isLoading, error, fetchSuggestions, clearSuggestions };
}

/**
 * Local template-based suggestions (no API required)
 */
function getLocalSuggestions(context: SuggestionContext): string[] {
  switch (context.type) {
    case "summary": {
      const skills = context.skills || [];
      const role = context.role || "";
      const tones: SummaryTone[] = ["professional", "enthusiastic", "technical"];
      const selectedTone = context.tone || "professional";

      // Return the selected tone first, then others
      const orderedTones = [selectedTone, ...tones.filter(t => t !== selectedTone)];
      return orderedTones.map(tone => getSummaryTemplate(skills, role, tone));
    }

    case "bullet": {
      const role = context.role || "Developer";
      const company = context.company || "company";
      return [
        `Developed and maintained key features for ${company}'s core product, improving user engagement by 25%`,
        `Collaborated with cross-functional team of 5+ developers to deliver critical ${role.toLowerCase()} projects on time`,
        `Implemented automated testing pipeline, achieving 90% code coverage and reducing bug reports by 40%`,
        `Optimized database queries and API response times, resulting in 35% faster page load speeds`,
        `Led code review sessions and mentored junior developers, improving team code quality standards`,
      ];
    }

    case "skills": {
      return getRelatedSkillSuggestions(context.skills || [], 8);
    }

    case "project-description": {
      const techStack = context.skills?.join(", ") || "modern technologies";
      return [
        `Built a full-stack web application using ${techStack} that enables users to efficiently manage their workflow. Implemented responsive design, authentication, and real-time data synchronization.`,
        `Developed a scalable platform leveraging ${techStack} with features including user authentication, data visualization dashboards, and RESTful API integration. Deployed on cloud infrastructure with CI/CD pipeline.`,
        `Engineered a comprehensive solution using ${techStack}, featuring real-time collaboration, advanced search functionality, and performance optimizations that reduced load times by 40%.`,
      ];
    }

    case "coursework": {
      return getCourseworkSuggestions(context.field || "");
    }

    default:
      return [];
  }
}
