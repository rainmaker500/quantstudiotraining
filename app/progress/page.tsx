"use client";

import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProgressRing } from "@/components/common/ProgressRing";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/contexts/ProgressContext";
import { Award, Clock, CheckCircle2, TrendingUp } from "lucide-react";
import { pageTransition } from "@/lib/animations";

const modules = [
  { id: "introduction", title: "Introduction to Studio 7 Flex" },
  { id: "setup", title: "Machine Setup & Configuration" },
  { id: "respiratory", title: "Respiratory Panel Testing" },
  { id: "uti", title: "UTI Panel Testing" },
  { id: "sti", title: "STI Panel Testing" },
  { id: "maintenance", title: "Maintenance & Calibration" },
  { id: "troubleshooting", title: "Troubleshooting & QC" },
];

export default function ProgressPage() {
  const { moduleProgress, quizScores, overallProgress, timeSpent } = useProgress();

  const completedModules = Object.values(moduleProgress).filter((m) => m.completed).length;
  const totalTimeSpent = Object.values(timeSpent).reduce((sum, time) => sum + time, 0);
  const totalMinutes = Math.round(totalTimeSpent / 60);

  const averageQuizScore =
    Object.keys(quizScores).length > 0
      ? Math.round(
          Object.values(quizScores).reduce((sum, quiz) => sum + (quiz.score / quiz.totalQuestions) * 100, 0) /
            Object.keys(quizScores).length
        )
      : 0;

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
        <section className="border-b border-border/40 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold text-foreground">Your Progress</h1>
              <p className="text-lg text-muted-foreground">
                Track your learning journey and achievements
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            {/* Overall Progress */}
            <div className="mb-12 text-center">
              <ProgressRing progress={overallProgress} size={160} strokeWidth={12} className="mb-6" />
              <h2 className="text-2xl font-bold text-foreground">Overall Progress</h2>
              <p className="text-muted-foreground">
                {completedModules} of {modules.length} modules completed
              </p>
            </div>

            {/* Stats Grid */}
            <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed Modules</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{completedModules}/{modules.length}</div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Quiz Score</CardTitle>
                  <Award className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{averageQuizScore}%</div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
                  <Clock className="h-4 w-4 text-mint" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalMinutes}m</div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{overallProgress}%</div>
                </CardContent>
              </Card>
            </div>

            {/* Module Progress Details */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Module Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {modules.map((module) => {
                    const progress = moduleProgress[module.id]?.progress || 0;
                    const completed = moduleProgress[module.id]?.completed || false;
                    const quizScore = quizScores[module.id];

                    return (
                      <div key={module.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <h3 className="font-medium text-foreground">{module.title}</h3>
                            {completed && (
                              <Badge variant="secondary" className="text-xs">
                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                Completed
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            {quizScore && (
                              <span className="text-sm text-muted-foreground">
                                Quiz: {Math.round((quizScore.score / quizScore.totalQuestions) * 100)}%
                              </span>
                            )}
                            <span className="text-sm font-medium text-foreground">{progress}%</span>
                          </div>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

