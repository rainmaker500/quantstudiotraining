"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { pageTransition, container, item } from "@/lib/animations";
import { FileText, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { scenarios } from "@/data/scenarios";

const difficultyColors = {
  beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
  intermediate: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
};

export default function ScenariosPage() {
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h1 className="mb-4 text-4xl font-bold text-foreground">Real-World Scenarios</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Apply your knowledge through interactive real-world scenarios. Make decisions and learn from feedback.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Scenarios Grid */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {scenarios.map((scenario) => (
                <motion.div key={scenario.id} variants={item}>
                  <Link href={`/scenarios/${scenario.id}`}>
                    <Card className="h-full cursor-pointer shadow-card transition-all hover:shadow-elevated">
                      <CardHeader>
                        <div className="mb-3 flex items-start justify-between">
                          <Badge className={difficultyColors[scenario.difficulty]}>
                            {scenario.difficulty}
                          </Badge>
                          <Badge variant="outline">{scenario.category}</Badge>
                        </div>
                        <CardTitle className="line-clamp-2">{scenario.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                          {scenario.description}
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4" />
                            <span>{scenario.steps.length} steps</span>
                          </div>
                          <div className="text-sm font-medium text-primary">
                            Click to start scenario →
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* Learning Objectives */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 rounded-xl bg-muted/50 p-8"
            >
              <h2 className="mb-4 text-2xl font-bold text-foreground">What You'll Learn</h2>
              <p className="mb-4 text-muted-foreground">
                These scenarios are designed to help you:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                  <span>Apply theoretical knowledge to practical situations</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="mt-1 h-5 w-5 text-primary" />
                  <span>Develop critical thinking and problem-solving skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="mt-1 h-5 w-5 text-primary" />
                  <span>Learn from mistakes in a safe training environment</span>
                </li>
                <li className="flex items-start gap-2">
                  <FileText className="mt-1 h-5 w-5 text-primary" />
                  <span>Understand best practices and common pitfalls</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

