"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { ModuleCard } from "@/components/common/ModuleCard";
import { useProgress } from "@/contexts/ProgressContext";
import { Button } from "@/components/ui/button";
import { BookOpen, Award, FileText, TrendingUp } from "lucide-react";
import { pageTransition, container, item } from "@/lib/animations";

const modules = [
  {
    id: "introduction",
    title: "Introduction to Studio 7 Flex",
    description: "Learn about the system capabilities, safety protocols, and regulatory compliance requirements.",
    duration: "45 minutes",
    color: "purple" as const,
  },
  {
    id: "setup",
    title: "Machine Setup & Configuration",
    description: "Complete guide to installation, configuration, and calibration of the Studio 7 Flex system.",
    duration: "60 minutes",
    color: "pink" as const,
  },
  {
    id: "respiratory",
    title: "Respiratory Panel Testing",
    description: "Comprehensive training on respiratory pathogen detection including sample prep and result interpretation.",
    duration: "75 minutes",
    color: "mint" as const,
  },
  {
    id: "uti",
    title: "UTI Panel Testing",
    description: "Complete guide to urinary tract infection panel testing and clinical correlation.",
    duration: "60 minutes",
    color: "purple" as const,
  },
  {
    id: "sti",
    title: "STI Panel Testing",
    description: "Sensitive handling and testing procedures for sexually transmitted infection panels.",
    duration: "60 minutes",
    color: "pink" as const,
  },
  {
    id: "maintenance",
    title: "Maintenance & Calibration",
    description: "Essential maintenance procedures and calibration protocols for optimal performance.",
    duration: "50 minutes",
    color: "mint" as const,
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting & QC",
    description: "Master troubleshooting techniques and quality control procedures.",
    duration: "70 minutes",
    color: "purple" as const,
  },
];

export default function Home() {
  const { moduleProgress, overallProgress, isModuleLocked } = useProgress();

  return (
    <MainLayout>
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen"
      >
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="mb-6 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Studio 7 Flex Training
              </h1>
              <p className="mb-2 text-xl text-muted-foreground">
                ThermoFisher PCR System
              </p>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                Comprehensive training for molecular diagnostics technicians. Master the Studio 7 Flex system from setup to advanced troubleshooting.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/modules">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Start Training
                  </Button>
                </Link>
                <Link href="/progress">
                  <Button size="lg" variant="outline">
                    View Progress
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-border/40 bg-background px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              <motion.div variants={item} className="rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-6 shadow-card">
                <div className="mb-2 flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">7</h3>
                </div>
                <p className="text-sm text-muted-foreground">Training Modules</p>
              </motion.div>

              <motion.div variants={item} className="rounded-xl bg-gradient-to-br from-accent/10 to-secondary/10 p-6 shadow-card">
                <div className="mb-2 flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2">
                    <FileText className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">70+</h3>
                </div>
                <p className="text-sm text-muted-foreground">Quiz Questions</p>
              </motion.div>

              <motion.div variants={item} className="rounded-xl bg-gradient-to-br from-mint/10 to-secondary/10 p-6 shadow-card">
                <div className="mb-2 flex items-center gap-3">
                  <div className="rounded-lg bg-mint/10 p-2">
                    <Award className="h-5 w-5 text-mint" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">150+</h3>
                </div>
                <p className="text-sm text-muted-foreground">Flashcards</p>
              </motion.div>

              <motion.div variants={item} className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-6 shadow-card">
                <div className="mb-2 flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{overallProgress}%</h3>
                </div>
                <p className="text-sm text-muted-foreground">Your Progress</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12 text-center"
            >
              <h2 className="mb-4 text-3xl font-bold text-foreground">Training Modules</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Complete all modules to become proficient in operating the Studio 7 Flex PCR system.
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {modules.map((module, index) => (
                <motion.div key={module.id} variants={item}>
                  <ModuleCard
                    id={module.id}
                    title={module.title}
                    description={module.description}
                    duration={module.duration}
                    progress={moduleProgress[module.id]?.progress || 0}
                    isLocked={isModuleLocked(module.id, index)}
                    isCompleted={moduleProgress[module.id]?.completed || false}
                    color={module.color}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Interactive Learning</h3>
                <p className="text-muted-foreground">
                  Engage with interactive content, quizzes, and real-world scenarios to reinforce your knowledge.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-accent/10 p-4">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Track Progress</h3>
                <p className="text-muted-foreground">
                  Monitor your progress through each module and earn completion certificates.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-mint/10 p-4">
                  <FileText className="h-8 w-8 text-mint" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Comprehensive Content</h3>
                <p className="text-muted-foreground">
                  From basic setup to advanced troubleshooting, everything you need to master the system.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}
