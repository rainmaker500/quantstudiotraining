"use client";

import { motion } from "framer-motion";
import { QuizQuestion } from "@/data/quizzes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Info } from "lucide-react";

interface QuestionCardProps {
  question: QuizQuestion;
  selectedAnswer?: string | number;
  onAnswer: (answer: string | number) => void;
  showExplanation?: boolean;
}

export function QuestionCard({ question, selectedAnswer, onAnswer, showExplanation }: QuestionCardProps) {
  const isCorrect = selectedAnswer !== undefined && 
    (selectedAnswer === question.correctAnswer || selectedAnswer.toString() === question.correctAnswer.toString());

  const difficultyColors = {
    easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
    medium: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
    hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="mb-3 flex items-center justify-between">
          <Badge className={difficultyColors[question.difficulty]}>{question.difficulty}</Badge>
          <Badge variant="outline">{question.type}</Badge>
        </div>
        <CardTitle className="text-xl">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Options */}
        {question.type === "multiple-choice" && question.options && (
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === question.correctAnswer;
              const showCorrect = showExplanation && isCorrectOption;
              const showIncorrect = showExplanation && isSelected && !isCorrectOption;

              return (
                <motion.button
                  key={index}
                  onClick={() => !showExplanation && onAnswer(index)}
                  disabled={showExplanation}
                  whileHover={{ scale: showExplanation ? 1 : 1.02 }}
                  whileTap={{ scale: showExplanation ? 1 : 0.98 }}
                  className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                    isSelected
                      ? showIncorrect
                        ? "border-red-500 bg-red-50 dark:bg-red-950"
                        : "border-primary bg-primary/5"
                      : showCorrect
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : "border-border hover:border-primary/50"
                  } ${showExplanation ? "cursor-default" : "cursor-pointer"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex-1">{option}</span>
                    {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                    {showIncorrect && <XCircle className="h-5 w-5 text-red-600" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* True/False */}
        {question.type === "true-false" && (
          <div className="grid grid-cols-2 gap-4">
            {["true", "false"].map((option) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === question.correctAnswer;
              const showCorrect = showExplanation && isCorrectOption;
              const showIncorrect = showExplanation && isSelected && !isCorrectOption;

              return (
                <motion.button
                  key={option}
                  onClick={() => !showExplanation && onAnswer(option)}
                  disabled={showExplanation}
                  whileHover={{ scale: showExplanation ? 1 : 1.02 }}
                  whileTap={{ scale: showExplanation ? 1 : 0.98 }}
                  className={`rounded-lg border-2 p-6 text-center text-lg font-medium capitalize transition-all ${
                    isSelected
                      ? showIncorrect
                        ? "border-red-500 bg-red-50 dark:bg-red-950"
                        : "border-primary bg-primary/5"
                      : showCorrect
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : "border-border hover:border-primary/50"
                  } ${showExplanation ? "cursor-default" : "cursor-pointer"}`}
                >
                  {option}
                  {showCorrect && <CheckCircle2 className="mx-auto mt-2 h-5 w-5 text-green-600" />}
                  {showIncorrect && <XCircle className="mx-auto mt-2 h-5 w-5 text-red-600" />}
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Explanation */}
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className={`rounded-lg border-l-4 p-4 ${
              isCorrect
                ? "border-green-500 bg-green-50 dark:bg-green-950"
                : "border-red-500 bg-red-50 dark:bg-red-950"
            }`}
          >
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <Info className="h-4 w-4" />
              <span>{isCorrect ? "Correct!" : "Incorrect"}</span>
            </div>
            <p className="text-sm">{question.explanation}</p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}

