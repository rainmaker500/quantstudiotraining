"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  getModuleProgress,
  setModuleProgress,
  getQuizScores,
  setQuizScore,
  getFlashcardProgress,
  setFlashcardProgress,
  getTimeSpent,
  addTimeSpent as addTimeSpentStorage,
  getOverallProgress as getOverallProgressStorage,
  ModuleProgress,
  QuizScores,
  FlashcardProgress,
  TimeSpent,
  QuizScore,
} from "@/lib/storage";

interface ProgressContextType {
  moduleProgress: ModuleProgress;
  quizScores: QuizScores;
  flashcardProgress: FlashcardProgress;
  timeSpent: TimeSpent;
  overallProgress: number;
  updateModuleProgress: (moduleId: string, data: Partial<ModuleProgress[string]>) => void;
  updateQuizScore: (moduleId: string, score: QuizScore) => void;
  updateFlashcardProgress: (moduleId: string, data: Partial<FlashcardProgress[string]>) => void;
  addTimeSpent: (moduleId: string, seconds: number) => void;
  isModuleLocked: (moduleId: string, moduleIndex: number) => boolean;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [moduleProgress, setModuleProgressState] = useState<ModuleProgress>({});
  const [quizScores, setQuizScoresState] = useState<QuizScores>({});
  const [flashcardProgress, setFlashcardProgressState] = useState<FlashcardProgress>({});
  const [timeSpent, setTimeSpentState] = useState<TimeSpent>({});
  const [overallProgress, setOverallProgress] = useState(0);

  // Load initial data
  useEffect(() => {
    setModuleProgressState(getModuleProgress());
    setQuizScoresState(getQuizScores());
    setFlashcardProgressState(getFlashcardProgress());
    setTimeSpentState(getTimeSpent());
    setOverallProgress(getOverallProgressStorage());
  }, []);

  const updateModuleProgress = (moduleId: string, data: Partial<ModuleProgress[string]>) => {
    setModuleProgress(moduleId, data);
    setModuleProgressState(getModuleProgress());
    setOverallProgress(getOverallProgressStorage());
  };

  const updateQuizScore = (moduleId: string, score: QuizScore) => {
    setQuizScore(moduleId, score);
    setQuizScoresState(getQuizScores());
  };

  const updateFlashcardProgress = (
    moduleId: string,
    data: Partial<FlashcardProgress[string]>
  ) => {
    setFlashcardProgress(moduleId, data);
    setFlashcardProgressState(getFlashcardProgress());
  };

  const addTimeSpent = (moduleId: string, seconds: number) => {
    addTimeSpentStorage(moduleId, seconds);
    setTimeSpentState(getTimeSpent());
  };

  // Determine if a module is locked (sequential access)
  const isModuleLocked = (moduleId: string, moduleIndex: number): boolean => {
    if (moduleIndex === 0) return false; // First module is always unlocked
    
    const modules = ["introduction", "setup", "respiratory", "uti", "sti", "maintenance", "troubleshooting"];
    const previousModuleId = modules[moduleIndex - 1];
    const previousProgress = moduleProgress[previousModuleId];
    
    // Unlock if previous module is at least 80% complete
    return !previousProgress || previousProgress.progress < 80;
  };

  return (
    <ProgressContext.Provider
      value={{
        moduleProgress,
        quizScores,
        flashcardProgress,
        timeSpent,
        overallProgress,
        updateModuleProgress,
        updateQuizScore,
        updateFlashcardProgress,
        addTimeSpent,
        isModuleLocked,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}

