"use client";

/* ═══════ Resume State Management Hook (v2 — Undo/Redo + Reorder) ═══════ */
import { useReducer, useEffect, useCallback, useRef, useMemo } from "react";
import type { ResumeData, Education, Experience, Skill, Project, PersonalInfo } from "../types/resume";
import { createEmptyResume } from "../types/resume";

const STORAGE_KEY = "gnanadhan_resume_data";
const MAX_HISTORY = 30;

/* ── History-aware wrapper ── */
interface HistoryState {
  past: ResumeData[];
  present: ResumeData;
  future: ResumeData[];
}

// ── Actions ──
type Action =
  | { type: "SET_ALL"; payload: ResumeData }
  | { type: "UPDATE_PERSONAL"; payload: Partial<PersonalInfo> }
  | { type: "ADD_EDUCATION"; payload: Education }
  | { type: "UPDATE_EDUCATION"; payload: { id: string; data: Partial<Education> } }
  | { type: "REMOVE_EDUCATION"; payload: string }
  | { type: "REORDER_EDUCATION"; payload: { fromIndex: number; toIndex: number } }
  | { type: "ADD_EXPERIENCE"; payload: Experience }
  | { type: "UPDATE_EXPERIENCE"; payload: { id: string; data: Partial<Experience> } }
  | { type: "REMOVE_EXPERIENCE"; payload: string }
  | { type: "REORDER_EXPERIENCE"; payload: { fromIndex: number; toIndex: number } }
  | { type: "ADD_EXPERIENCE_BULLET"; payload: { experienceId: string; bullet: string } }
  | { type: "UPDATE_EXPERIENCE_BULLET"; payload: { experienceId: string; index: number; bullet: string } }
  | { type: "REMOVE_EXPERIENCE_BULLET"; payload: { experienceId: string; index: number } }
  | { type: "REORDER_EXPERIENCE_BULLETS"; payload: { experienceId: string; fromIndex: number; toIndex: number } }
  | { type: "ADD_SKILL"; payload: Skill }
  | { type: "UPDATE_SKILL"; payload: { id: string; data: Partial<Skill> } }
  | { type: "REMOVE_SKILL"; payload: string }
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "UPDATE_PROJECT"; payload: { id: string; data: Partial<Project> } }
  | { type: "REMOVE_PROJECT"; payload: string }
  | { type: "REORDER_PROJECTS"; payload: { fromIndex: number; toIndex: number } }
  | { type: "ADD_PROJECT_TECH"; payload: { projectId: string; tech: string } }
  | { type: "REMOVE_PROJECT_TECH"; payload: { projectId: string; tech: string } }
  | { type: "RESET" }
  | { type: "UNDO" }
  | { type: "REDO" };

/* ── Array reorder helper ── */
function reorder<T>(list: T[], from: number, to: number): T[] {
  const result = [...list];
  const [moved] = result.splice(from, 1);
  result.splice(to, 0, moved);
  return result;
}

/* ── Inner data reducer (pure resume transforms) ── */
function dataReducer(state: ResumeData, action: Action): ResumeData {
  switch (action.type) {
    case "SET_ALL":
      return action.payload;

    case "UPDATE_PERSONAL":
      return { ...state, personalInfo: { ...state.personalInfo, ...action.payload } };

    case "ADD_EDUCATION":
      return { ...state, education: [...state.education, action.payload] };

    case "UPDATE_EDUCATION":
      return {
        ...state,
        education: state.education.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };

    case "REMOVE_EDUCATION":
      return { ...state, education: state.education.filter((e) => e.id !== action.payload) };

    case "REORDER_EDUCATION":
      return { ...state, education: reorder(state.education, action.payload.fromIndex, action.payload.toIndex) };

    case "ADD_EXPERIENCE":
      return { ...state, experience: [...state.experience, action.payload] };

    case "UPDATE_EXPERIENCE":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.data } : e
        ),
      };

    case "REMOVE_EXPERIENCE":
      return { ...state, experience: state.experience.filter((e) => e.id !== action.payload) };

    case "REORDER_EXPERIENCE":
      return { ...state, experience: reorder(state.experience, action.payload.fromIndex, action.payload.toIndex) };

    case "ADD_EXPERIENCE_BULLET":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.experienceId
            ? { ...e, bullets: [...e.bullets, action.payload.bullet] }
            : e
        ),
      };

    case "UPDATE_EXPERIENCE_BULLET":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.experienceId
            ? {
                ...e,
                bullets: e.bullets.map((b, i) =>
                  i === action.payload.index ? action.payload.bullet : b
                ),
              }
            : e
        ),
      };

    case "REMOVE_EXPERIENCE_BULLET":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.experienceId
            ? { ...e, bullets: e.bullets.filter((_, i) => i !== action.payload.index) }
            : e
        ),
      };

    case "REORDER_EXPERIENCE_BULLETS":
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.payload.experienceId
            ? { ...e, bullets: reorder(e.bullets, action.payload.fromIndex, action.payload.toIndex) }
            : e
        ),
      };

    case "ADD_SKILL":
      return { ...state, skills: [...state.skills, action.payload] };

    case "UPDATE_SKILL":
      return {
        ...state,
        skills: state.skills.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload.data } : s
        ),
      };

    case "REMOVE_SKILL":
      return { ...state, skills: state.skills.filter((s) => s.id !== action.payload) };

    case "ADD_PROJECT":
      return { ...state, projects: [...state.projects, action.payload] };

    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? { ...p, ...action.payload.data } : p
        ),
      };

    case "REMOVE_PROJECT":
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) };

    case "REORDER_PROJECTS":
      return { ...state, projects: reorder(state.projects, action.payload.fromIndex, action.payload.toIndex) };

    case "ADD_PROJECT_TECH":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.projectId
            ? { ...p, techStack: [...p.techStack, action.payload.tech] }
            : p
        ),
      };

    case "REMOVE_PROJECT_TECH":
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.projectId
            ? { ...p, techStack: p.techStack.filter((t) => t !== action.payload.tech) }
            : p
        ),
      };

    case "RESET":
      return createEmptyResume();

    default:
      return state;
  }
}

/* ── History-aware reducer ── */
function historyReducer(state: HistoryState, action: Action): HistoryState {
  // Handle undo/redo separately
  if (action.type === "UNDO") {
    if (state.past.length === 0) return state;
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, -1);
    return {
      past: newPast,
      present: previous,
      future: [state.present, ...state.future],
    };
  }

  if (action.type === "REDO") {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    return {
      past: [...state.past, state.present],
      present: next,
      future: newFuture,
    };
  }

  // SET_ALL during hydration shouldn't create history
  if (action.type === "SET_ALL") {
    return {
      past: [],
      present: action.payload,
      future: [],
    };
  }

  // For all other actions, push current state to history
  const newPresent = dataReducer(state.present, action);

  // Don't push if state didn't actually change
  if (newPresent === state.present) return state;

  // Avoid pushing duplicate undo entries for rapid text typing
  // Only push to past if the action is a structural change (not UPDATE_PERSONAL for single key edits)
  const shouldPush = action.type !== "UPDATE_PERSONAL" &&
    action.type !== "UPDATE_EXPERIENCE_BULLET" &&
    action.type !== "UPDATE_EDUCATION" &&
    action.type !== "UPDATE_EXPERIENCE" &&
    action.type !== "UPDATE_PROJECT" &&
    action.type !== "UPDATE_SKILL";

  if (shouldPush) {
    return {
      past: [...state.past.slice(-MAX_HISTORY), state.present],
      present: newPresent,
      future: [], // Clear redo stack on new action
    };
  }

  return {
    ...state,
    present: newPresent,
    // Don't clear future for text edits — allows redo after typing
  };
}

/* ── Save checkpoint hook — for debounced undo points ── */
function useDebouncedCheckpoint(state: HistoryState, dispatch: React.Dispatch<Action>) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCheckpointRef = useRef<string>("");

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const currentJson = JSON.stringify(state.present);
      if (currentJson !== lastCheckpointRef.current && lastCheckpointRef.current !== "") {
        // We don't dispatch anything — the periodic text edits are captured
        // by the structural actions that follow them. This just tracks it.
      }
      lastCheckpointRef.current = currentJson;
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [state.present, dispatch]);
}

/* ═══════ Main Hook ═══════ */
export function useResumeState() {
  const initialState: HistoryState = {
    past: [],
    present: createEmptyResume(),
    future: [],
  };

  const [state, dispatch] = useReducer(historyReducer, initialState);
  const { present: data } = state;
  const isHydrated = useRef(false);

  // Debounced checkpoint for undo points
  useDebouncedCheckpoint(state, dispatch);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ResumeData;
        dispatch({ type: "SET_ALL", payload: parsed });
      }
    } catch {
      // Ignore parse errors
    }
    isHydrated.current = true;
  }, []);

  // Auto-save to localStorage on every change (after hydration)
  useEffect(() => {
    if (!isHydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }, [data]);

  // ── Undo / Redo ──
  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;
  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);
  const redo = useCallback(() => dispatch({ type: "REDO" }), []);

  // ── Personal Info ──
  const updatePersonal = useCallback(
    (updates: Partial<PersonalInfo>) => dispatch({ type: "UPDATE_PERSONAL", payload: updates }),
    []
  );

  // ── Education ──
  const addEducation = useCallback(
    (edu: Education) => dispatch({ type: "ADD_EDUCATION", payload: edu }),
    []
  );
  const updateEducation = useCallback(
    (id: string, data: Partial<Education>) =>
      dispatch({ type: "UPDATE_EDUCATION", payload: { id, data } }),
    []
  );
  const removeEducation = useCallback(
    (id: string) => dispatch({ type: "REMOVE_EDUCATION", payload: id }),
    []
  );
  const reorderEducation = useCallback(
    (fromIndex: number, toIndex: number) =>
      dispatch({ type: "REORDER_EDUCATION", payload: { fromIndex, toIndex } }),
    []
  );

  // ── Experience ──
  const addExperience = useCallback(
    (exp: Experience) => dispatch({ type: "ADD_EXPERIENCE", payload: exp }),
    []
  );
  const updateExperience = useCallback(
    (id: string, data: Partial<Experience>) =>
      dispatch({ type: "UPDATE_EXPERIENCE", payload: { id, data } }),
    []
  );
  const removeExperience = useCallback(
    (id: string) => dispatch({ type: "REMOVE_EXPERIENCE", payload: id }),
    []
  );
  const reorderExperience = useCallback(
    (fromIndex: number, toIndex: number) =>
      dispatch({ type: "REORDER_EXPERIENCE", payload: { fromIndex, toIndex } }),
    []
  );
  const addExperienceBullet = useCallback(
    (experienceId: string, bullet: string) =>
      dispatch({ type: "ADD_EXPERIENCE_BULLET", payload: { experienceId, bullet } }),
    []
  );
  const updateExperienceBullet = useCallback(
    (experienceId: string, index: number, bullet: string) =>
      dispatch({ type: "UPDATE_EXPERIENCE_BULLET", payload: { experienceId, index, bullet } }),
    []
  );
  const removeExperienceBullet = useCallback(
    (experienceId: string, index: number) =>
      dispatch({ type: "REMOVE_EXPERIENCE_BULLET", payload: { experienceId, index } }),
    []
  );
  const reorderExperienceBullets = useCallback(
    (experienceId: string, fromIndex: number, toIndex: number) =>
      dispatch({ type: "REORDER_EXPERIENCE_BULLETS", payload: { experienceId, fromIndex, toIndex } }),
    []
  );

  // ── Skills ──
  const addSkill = useCallback(
    (skill: Skill) => dispatch({ type: "ADD_SKILL", payload: skill }),
    []
  );
  const updateSkill = useCallback(
    (id: string, data: Partial<Skill>) =>
      dispatch({ type: "UPDATE_SKILL", payload: { id, data } }),
    []
  );
  const removeSkill = useCallback(
    (id: string) => dispatch({ type: "REMOVE_SKILL", payload: id }),
    []
  );

  // ── Projects ──
  const addProject = useCallback(
    (project: Project) => dispatch({ type: "ADD_PROJECT", payload: project }),
    []
  );
  const updateProject = useCallback(
    (id: string, data: Partial<Project>) =>
      dispatch({ type: "UPDATE_PROJECT", payload: { id, data } }),
    []
  );
  const removeProject = useCallback(
    (id: string) => dispatch({ type: "REMOVE_PROJECT", payload: id }),
    []
  );
  const reorderProjects = useCallback(
    (fromIndex: number, toIndex: number) =>
      dispatch({ type: "REORDER_PROJECTS", payload: { fromIndex, toIndex } }),
    []
  );
  const addProjectTech = useCallback(
    (projectId: string, tech: string) =>
      dispatch({ type: "ADD_PROJECT_TECH", payload: { projectId, tech } }),
    []
  );
  const removeProjectTech = useCallback(
    (projectId: string, tech: string) =>
      dispatch({ type: "REMOVE_PROJECT_TECH", payload: { projectId, tech } }),
    []
  );

  const resetResume = useCallback(() => {
    dispatch({ type: "RESET" });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  // ── Computed: completion percentage ──
  const completionPercentage = useMemo(() => {
    let filled = 0;
    let total = 0;

    // Personal (6 main fields + summary)
    const p = data.personalInfo;
    total += 7;
    if (p.firstName.trim()) filled++;
    if (p.lastName.trim()) filled++;
    if (p.email.trim()) filled++;
    if (p.phone.trim()) filled++;
    if (p.location.trim()) filled++;
    if (p.summary.trim()) filled++;
    if (p.linkedin.trim() || p.github.trim() || p.portfolio.trim()) filled++;

    // Education (1 point per entry, min 1)
    total += 1;
    if (data.education.length > 0) filled++;

    // Experience (1 point for having entries, but optional)
    total += 1;
    if (data.experience.length > 0 || data.projects.length >= 2) filled++;

    // Skills (1 point for 3+)
    total += 1;
    if (data.skills.length >= 3) filled++;

    // Projects (1 point for having entries)
    total += 1;
    if (data.projects.length > 0) filled++;

    return Math.round((filled / total) * 100);
  }, [data]);

  return {
    data,
    // Undo/Redo
    canUndo,
    canRedo,
    undo,
    redo,
    // Personal
    updatePersonal,
    // Education
    addEducation,
    updateEducation,
    removeEducation,
    reorderEducation,
    // Experience
    addExperience,
    updateExperience,
    removeExperience,
    reorderExperience,
    addExperienceBullet,
    updateExperienceBullet,
    removeExperienceBullet,
    reorderExperienceBullets,
    // Skills
    addSkill,
    updateSkill,
    removeSkill,
    // Projects
    addProject,
    updateProject,
    removeProject,
    reorderProjects,
    addProjectTech,
    removeProjectTech,
    // Reset
    resetResume,
    // Computed
    completionPercentage,
  };
}

export type ResumeActions = ReturnType<typeof useResumeState>;
