"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scenario, ScenarioStep } from "@/data/scenarios";
import { DecisionPoint } from "./DecisionPoint";
import { FeedbackPanel } from "./FeedbackPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, RotateCcw, Award } from "lucide-react";

interface ScenarioViewerProps {
  scenario: Scenario;
  onComplete?: (correctChoices: number, totalSteps: number) => void;
}

export function ScenarioViewer({ scenario, onComplete }: ScenarioViewerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [userChoices, setUserChoices] = useState<Record<string, number>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentStep = scenario.steps[currentStepIndex];
  const progress = ((currentStepIndex + 1) / scenario.steps.length) * 100;
  const userChoice = userChoices[currentStep.id];

  const handleChoice = (optionIndex: number) => {
    setUserChoices((prev) => ({ ...prev, [currentStep.id]: optionIndex }));
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentStepIndex < scenario.steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      setShowFeedback(false);
    } else {
      // Scenario complete
      const correctChoices = scenario.steps.filter(
        (step) => userChoices[step.id] === step.correctOption
      ).length;
      setCompleted(true);
      onComplete?.(correctChoices, scenario.steps.length);
    }
  };

  const handleRetry = () => {
    setCurrentStepIndex(0);
    setUserChoices({});
    setShowFeedback(false);
    setCompleted(false);
  };

  if (completed) {
    const correctChoices = scenario.steps.filter(
      (step) => userChoices[step.id] === step.correctOption
    ).length;
    const score = Math.round((correctChoices / scenario.steps.length) * 100);
    const passed = score >= 70;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="shadow-elevated">
          <CardContent className="p-12 text-center">
            <div className={`mx-auto mb-6 inline-flex items-center justify-center rounded-full p-6 ${
              passed ? "bg-green-100 dark:bg-green-900" : "bg-amber-100 dark:bg-amber-900"
            }`}>
              {passed ? (
                <Award className="h-16 w-16 text-green-600 dark:text-green-400" />
              ) : (
                <RotateCcw className="h-16 w-16 text-amber-600 dark:text-amber-400" />
              )}
            </div>

            <h2 className="mb-4 text-3xl font-bold">Scenario Complete!</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              {passed
                ? "Great job! You demonstrated good decision-making skills."
                : "You completed the scenario. Review your choices to improve."}
            </p>

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="text-2xl font-bold">{correctChoices}/{scenario.steps.length}</div>
                <div className="text-sm text-muted-foreground">Correct Decisions</div>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="text-2xl font-bold">{score}%</div>
                <div className="text-sm text-muted-foreground">Score</div>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <div className={`text-2xl font-bold ${passed ? "text-green-600" : "text-amber-600"}`}>
                  {passed ? "Passed" : "Review"}
                </div>
                <div className="text-sm text-muted-foreground">Status</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Learning Objectives Covered:</h3>
              <ul className="space-y-2 text-left text-sm text-muted-foreground">
                {scenario.learningObjectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button onClick={handleRetry} size="lg" className="mt-8">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              Step {currentStepIndex + 1} of {scenario.steps.length}
            </CardTitle>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Current Step */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <DecisionPoint
            step={currentStep}
            selectedOption={userChoice}
            onChoice={handleChoice}
            disabled={showFeedback}
          />
        </motion.div>
      </AnimatePresence>

      {/* Feedback */}
      {showFeedback && userChoice !== undefined && (
        <FeedbackPanel
          isCorrect={userChoice === currentStep.correctOption}
          feedback={
            userChoice === currentStep.correctOption
              ? currentStep.feedback.correct
              : currentStep.feedback.incorrect
          }
          onNext={handleNext}
          isLastStep={currentStepIndex === scenario.steps.length - 1}
        />
      )}

      {/* Progress Dots */}
      <div className="flex justify-center gap-2">
        {scenario.steps.map((step, index) => {
          const isCompleted = userChoices[step.id] !== undefined;
          const isCurrent = index === currentStepIndex;
          const isCorrect = userChoices[step.id] === step.correctOption;

          return (
            <div
              key={step.id}
              className={`h-3 w-3 rounded-full transition-all ${
                isCurrent
                  ? "w-8 bg-primary"
                  : isCompleted
                  ? isCorrect
                    ? "bg-green-500"
                    : "bg-red-500"
                  : "bg-muted"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

