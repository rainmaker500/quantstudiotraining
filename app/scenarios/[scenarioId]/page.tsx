"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { ScenarioViewer } from "@/components/scenarios/ScenarioViewer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { scenarios } from "@/data/scenarios";
import { ArrowLeft, FileText } from "lucide-react";
import { pageTransition } from "@/lib/animations";

const difficultyColors = {
  beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
  intermediate: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
};

export default function ScenarioDetailPage({ params }: { params: Promise<{ scenarioId: string }> }) {
  const { scenarioId } = use(params);
  const scenario = scenarios.find((s) => s.id === scenarioId);

  if (!scenario) {
    return (
      <MainLayout>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Scenario Not Found</h1>
            <Link href="/scenarios">
              <Button>Back to Scenarios</Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  const handleComplete = (correctChoices: number, totalSteps: number) => {
    console.log(`Scenario completed: ${correctChoices}/${totalSteps} correct`);
    // Could save to localStorage or send to analytics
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
            <Link href="/scenarios">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Scenarios
              </Button>
            </Link>
            
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge className={difficultyColors[scenario.difficulty]}>
                    {scenario.difficulty}
                  </Badge>
                  <Badge variant="outline">{scenario.category}</Badge>
                  <Badge variant="outline">{scenario.steps.length} steps</Badge>
                </div>
                <h1 className="mb-2 text-3xl font-bold text-foreground">{scenario.title}</h1>
                <p className="text-muted-foreground">{scenario.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Scenario Content */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <ScenarioViewer scenario={scenario} onComplete={handleComplete} />
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

