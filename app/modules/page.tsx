"use client";

import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { ModuleCard } from "@/components/common/ModuleCard";
import { useProgress } from "@/contexts/ProgressContext";
import { pageTransition, container, item } from "@/lib/animations";
import { BookOpen } from "lucide-react";

const modules = [
  {
    id: "introduction",
    title: "Introduction to Studio 7 Flex",
    description: "Learn about the system capabilities, safety protocols, and regulatory compliance requirements for molecular diagnostics.",
    duration: "45 minutes",
    color: "purple" as const,
  },
  {
    id: "setup",
    title: "Machine Setup & Configuration",
    description: "Complete guide to unpacking, installing, configuring, and calibrating the Studio 7 Flex system for optimal performance.",
    duration: "60 minutes",
    color: "pink" as const,
  },
  {
    id: "respiratory",
    title: "Respiratory Panel Testing",
    description: "Comprehensive training on respiratory pathogen panels including sample preparation, assay setup, and result interpretation.",
    duration: "75 minutes",
    color: "mint" as const,
  },
  {
    id: "uti",
    title: "UTI Panel Testing",
    description: "Complete guide to urinary tract infection panel testing including sample handling and clinical correlation.",
    duration: "60 minutes",
    color: "purple" as const,
  },
  {
    id: "sti",
    title: "STI Panel Testing",
    description: "Sensitive handling and testing procedures for sexually transmitted infection panels with focus on confidentiality.",
    duration: "60 minutes",
    color: "pink" as const,
  },
  {
    id: "maintenance",
    title: "Maintenance & Calibration",
    description: "Essential maintenance procedures, preventive maintenance schedules, and calibration protocols.",
    duration: "50 minutes",
    color: "mint" as const,
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting & QC",
    description: "Master troubleshooting techniques, error code resolution, and quality control procedures.",
    duration: "70 minutes",
    color: "purple" as const,
  },
];

export default function ModulesPage() {
  const { moduleProgress, isModuleLocked } = useProgress();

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
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h1 className="mb-4 text-4xl font-bold text-foreground">Training Modules</h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Complete all seven modules to become proficient in operating the ThermoFisher Studio 7 Flex PCR system.
                Each module includes interactive content, quizzes, and practical examples.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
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

            {/* Learning Path Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 rounded-xl bg-muted/50 p-8"
            >
              <h2 className="mb-4 text-2xl font-bold text-foreground">Learning Path</h2>
              <p className="mb-4 text-muted-foreground">
                Modules unlock sequentially as you progress. Complete at least 80% of each module to unlock the next one.
                Each module includes:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">•</span>
                  <span>Comprehensive training content with detailed explanations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">•</span>
                  <span>Interactive quizzes to test your knowledge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">•</span>
                  <span>Flashcards for quick review of key concepts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">•</span>
                  <span>Real-world scenarios to apply your learning</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

