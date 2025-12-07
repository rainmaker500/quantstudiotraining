"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QuizQuestion } from "@/data/quizzes";
import { QuestionCard } from "./QuestionCard";
import { ResultsScreen } from "./ResultsScreen";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface QuizContainerProps {
  moduleId: string;
  questions: QuizQuestion[];
  passingScore: number;
  onComplete: (score: number, totalQuestions: number) => void;
}

export function QuizContainer({ moduleId, questions, passingScore, onComplete }: QuizContainerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (answer: string | number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Calculate score and show results
      const correctAnswers = questions.filter(
        (q) => answers[q.id] === q.correctAnswer || answers[q.id]?.toString() === q.correctAnswer.toString()
      ).length;
      
      setShowResults(true);
      onComplete(correctAnswers, questions.length);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleReview = () => {
    setShowResults(false);
    setReviewMode(true);
    setCurrentQuestionIndex(0);
  };

  const handleRetry = () => {
    setAnswers({});
    setShowResults(false);
    setReviewMode(false);
    setCurrentQuestionIndex(0);
  };

  const calculateScore = () => {
    const correctAnswers = questions.filter(
      (q) => answers[q.id] === q.correctAnswer || answers[q.id]?.toString() === q.correctAnswer.toString()
    ).length;
    return Math.round((correctAnswers / questions.length) * 100);
  };

  if (showResults) {
    const score = calculateScore();
    const correctAnswers = questions.filter(
      (q) => answers[q.id] === q.correctAnswer || answers[q.id]?.toString() === q.correctAnswer.toString()
    ).length;

    return (
      <ResultsScreen
        score={score}
        correctAnswers={correctAnswers}
        totalQuestions={questions.length}
        passingScore={passingScore}
        onReview={handleReview}
        onRetry={handleRetry}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              Question {currentQuestionIndex + 1} of {questions.length}
            </CardTitle>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={answers[currentQuestion.id]}
            onAnswer={handleAnswer}
            showExplanation={reviewMode}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        <div className="flex gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentQuestionIndex
                  ? "w-8 bg-primary"
                  : answers[questions[index].id] !== undefined
                  ? "bg-primary/50"
                  : "bg-muted"
              }`}
              aria-label={`Go to question ${index + 1}`}
            />
          ))}
        </div>

        <Button
          onClick={handleNext}
          disabled={answers[currentQuestion.id] === undefined && !reviewMode}
        >
          {currentQuestionIndex === questions.length - 1 ? "Finish" : "Next"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

