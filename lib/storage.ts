/**
 * Local storage utilities for persisting training progress
 */

const STORAGE_KEYS = {
  MODULE_PROGRESS: "studio7_module_progress",
  QUIZ_SCORES: "studio7_quiz_scores",
  FLASHCARD_PROGRESS: "studio7_flashcard_progress",
  TIME_SPENT: "studio7_time_spent",
} as const;

// Module Progress
export interface ModuleProgress {
  [moduleId: string]: {
    completed: boolean;
    progress: number;
    lastAccessed: string;
    sectionsCompleted: string[];
  };
}

export function getModuleProgress(): ModuleProgress {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(STORAGE_KEYS.MODULE_PROGRESS);
  return stored ? JSON.parse(stored) : {};
}

export function setModuleProgress(moduleId: string, data: Partial<ModuleProgress[string]>) {
  const current = getModuleProgress();
  current[moduleId] = {
    ...current[moduleId],
    ...data,
    lastAccessed: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.MODULE_PROGRESS, JSON.stringify(current));
}

// Quiz Scores
export interface QuizScore {
  score: number;
  totalQuestions: number;
  completedAt: string;
  attempts: number;
}

export interface QuizScores {
  [moduleId: string]: QuizScore;
}

export function getQuizScores(): QuizScores {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(STORAGE_KEYS.QUIZ_SCORES);
  return stored ? JSON.parse(stored) : {};
}

export function setQuizScore(moduleId: string, score: QuizScore) {
  const current = getQuizScores();
  const existing = current[moduleId];
  current[moduleId] = {
    ...score,
    attempts: existing ? existing.attempts + 1 : 1,
  };
  localStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(current));
}

// Flashcard Progress
export interface FlashcardProgress {
  [moduleId: string]: {
    mastered: string[];
    reviewing: string[];
    lastStudied: string;
  };
}

export function getFlashcardProgress(): FlashcardProgress {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(STORAGE_KEYS.FLASHCARD_PROGRESS);
  return stored ? JSON.parse(stored) : {};
}

export function setFlashcardProgress(
  moduleId: string,
  data: Partial<FlashcardProgress[string]>
) {
  const current = getFlashcardProgress();
  current[moduleId] = {
    ...current[moduleId],
    ...data,
    lastStudied: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEYS.FLASHCARD_PROGRESS, JSON.stringify(current));
}

// Time Spent
export interface TimeSpent {
  [moduleId: string]: number; // in seconds
}

export function getTimeSpent(): TimeSpent {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(STORAGE_KEYS.TIME_SPENT);
  return stored ? JSON.parse(stored) : {};
}

export function addTimeSpent(moduleId: string, seconds: number) {
  const current = getTimeSpent();
  current[moduleId] = (current[moduleId] || 0) + seconds;
  localStorage.setItem(STORAGE_KEYS.TIME_SPENT, JSON.stringify(current));
}

// Clear all data
export function clearAllProgress() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}

// Calculate overall progress
export function getOverallProgress(): number {
  const progress = getModuleProgress();
  const moduleIds = Object.keys(progress);
  if (moduleIds.length === 0) return 0;
  
  const totalProgress = moduleIds.reduce(
    (sum, id) => sum + (progress[id].progress || 0),
    0
  );
  return Math.round(totalProgress / moduleIds.length);
}

