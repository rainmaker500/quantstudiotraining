"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/common/ProgressRing";
import { Trophy, Award, AlertCircle, RotateCcw, Eye } from "lucide-react";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";

interface ResultsScreenProps {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  passingScore: number;
  onReview: () => void;
  onRetry: () => void;
}

export function ResultsScreen({
  score,
  correctAnswers,
  totalQuestions,
  passingScore,
  onReview,
  onRetry,
}: ResultsScreenProps) {
  const passed = score >= passingScore;
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (passed) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [passed]);

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const getGrade = (score: number) => {
    if (score >= 90) return { letter: "A", color: "text-green-600" };
    if (score >= 80) return { letter: "B", color: "text-green-500" };
    if (score >= 70) return { letter: "C", color: "text-amber-500" };
    if (score >= 60) return { letter: "D", color: "text-amber-600" };
    return { letter: "F", color: "text-red-600" };
  };

  const grade = getGrade(score);

  return (
    <>
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={500} />}
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="shadow-elevated">
          <CardContent className="p-12 text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6 inline-flex items-center justify-center"
            >
              {passed ? (
                <div className="rounded-full bg-green-100 p-6 dark:bg-green-900">
                  <Trophy className="h-16 w-16 text-green-600 dark:text-green-400" />
                </div>
              ) : (
                <div className="rounded-full bg-amber-100 p-6 dark:bg-amber-900">
                  <AlertCircle className="h-16 w-16 text-amber-600 dark:text-amber-400" />
                </div>
              )}
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-2 text-3xl font-bold"
            >
              {passed ? "Congratulations!" : "Keep Practicing!"}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-8 text-lg text-muted-foreground"
            >
              {passed
                ? "You've passed the quiz!"
                : `You need ${passingScore}% to pass. You can retry to improve your score.`}
            </motion.p>

            {/* Score Display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-8"
            >
              <ProgressRing progress={score} size={180} strokeWidth={14} />
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8 grid gap-4 sm:grid-cols-3"
            >
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="text-2xl font-bold text-foreground">{correctAnswers}/{totalQuestions}</div>
                <div className="text-sm text-muted-foreground">Correct Answers</div>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <div className={`text-2xl font-bold ${grade.color}`}>{grade.letter}</div>
                <div className="text-sm text-muted-foreground">Grade</div>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <div className="text-2xl font-bold text-foreground">{score}%</div>
                <div className="text-sm text-muted-foreground">Score</div>
              </div>
            </motion.div>

            {/* Badges */}
            {passed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mb-8 flex flex-wrap justify-center gap-2"
              >
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                  <Award className="mr-1 h-3 w-3" />
                  Quiz Passed
                </Badge>
                {score >= 90 && (
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                    <Trophy className="mr-1 h-3 w-3" />
                    Excellent Performance
                  </Badge>
                )}
                {score === 100 && (
                  <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100">
                    <Trophy className="mr-1 h-3 w-3" />
                    Perfect Score!
                  </Badge>
                )}
              </motion.div>
            )}

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <Button onClick={onReview} variant="outline" size="lg">
                <Eye className="mr-2 h-4 w-4" />
                Review Answers
              </Button>
              <Button onClick={onRetry} size="lg">
                <RotateCcw className="mr-2 h-4 w-4" />
                Retry Quiz
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}

