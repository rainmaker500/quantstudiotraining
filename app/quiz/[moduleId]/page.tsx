"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { QuizContainer } from "@/components/quiz/QuizContainer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/contexts/ProgressContext";
import { quizzes } from "@/data/quizzes";
import { ArrowLeft, Brain } from "lucide-react";
import { pageTransition } from "@/lib/animations";

export default function QuizPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = use(params);
  const { updateQuizScore } = useProgress();
  const quiz = quizzes[moduleId];

  if (!quiz) {
    return (
      <MainLayout>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Quiz Not Found</h1>
            <Link href="/modules">
              <Button>Back to Modules</Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  const handleQuizComplete = (score: number, totalQuestions: number) => {
    updateQuizScore(moduleId, {
      score,
      totalQuestions,
      completedAt: new Date().toISOString(),
      attempts: 0, // Will be incremented in storage
    });
  };

  return (
    <MainLayout>
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen bg-background"
      >
        {/* Header */}
        <section className="border-b border-border/40 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-8 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <Link href={`/modules/${moduleId}`}>
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Module
              </Button>
            </Link>
            
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{quiz.title}</h1>
                <div className="mt-2 flex items-center gap-2">
                  <Badge>{quiz.questions.length} Questions</Badge>
                  <Badge variant="outline">Passing Score: {quiz.passingScore}%</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiz Content */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <QuizContainer
              moduleId={moduleId}
              questions={quiz.questions}
              passingScore={quiz.passingScore}
              onComplete={handleQuizComplete}
            />
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

