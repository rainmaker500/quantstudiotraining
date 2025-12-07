"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/contexts/ProgressContext";
import { ArrowLeft, ArrowRight, BookOpen, Brain, FileText, Award } from "lucide-react";
import { pageTransition } from "@/lib/animations";

// Import module data
import introductionData from "@/data/modules/introduction.json";
import setupData from "@/data/modules/setup.json";
import respiratoryData from "@/data/modules/respiratory.json";
import utiData from "@/data/modules/uti.json";
import stiData from "@/data/modules/sti.json";
import maintenanceData from "@/data/modules/maintenance.json";
import troubleshootingData from "@/data/modules/troubleshooting.json";

const moduleData: Record<string, any> = {
  introduction: introductionData,
  setup: setupData,
  respiratory: respiratoryData,
  uti: utiData,
  sti: stiData,
  maintenance: maintenanceData,
  troubleshooting: troubleshootingData,
};

const modules = [
  "introduction",
  "setup",
  "respiratory",
  "uti",
  "sti",
  "maintenance",
  "troubleshooting",
];

export default function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { moduleProgress, updateModuleProgress } = useProgress();
  const module = moduleData[slug];
  
  if (!module) {
    return (
      <MainLayout>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Module Not Found</h1>
            <Link href="/modules">
              <Button>Back to Modules</Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  const currentIndex = modules.indexOf(slug);
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;
  const prevModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const progress = moduleProgress[slug]?.progress || 0;

  const handleMarkProgress = (sectionId: string) => {
    const completedSections = moduleProgress[slug]?.sectionsCompleted || [];
    if (!completedSections.includes(sectionId)) {
      const newCompleted = [...completedSections, sectionId];
      const newProgress = Math.round((newCompleted.length / module.sections.length) * 100);
      
      updateModuleProgress(slug, {
        progress: newProgress,
        completed: newProgress >= 80,
        sectionsCompleted: newCompleted,
      });
    }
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
        <section className="border-b border-border/40 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <Link href="/modules">
              <Button variant="ghost" className="group mb-6">
                <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Back to Modules
              </Button>
            </Link>
            
            <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <Badge className="text-sm" variant="outline">{module.duration}</Badge>
                  <Badge className="text-sm" variant="outline">
                    {module.sections.length} Sections
                  </Badge>
                  {progress >= 80 && (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                      <Award className="mr-1 h-3 w-3" />
                      Module Complete
                    </Badge>
                  )}
                </div>
                <h1 className="mb-4 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
                  {module.title}
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {module.description}
                </p>
              </div>

              <Card className="h-fit shadow-card">
                <CardContent className="p-6">
                  <div className="mb-4 text-center">
                    <div className="mb-2 text-4xl font-bold text-primary">{progress}%</div>
                    <div className="text-sm text-muted-foreground">Module Progress</div>
                  </div>
                  <Progress value={progress} className="mb-4 h-3" />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sections Completed</span>
                      <span className="font-medium">
                        {moduleProgress[slug]?.sectionsCompleted?.length || 0}/{module.sections.length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Time</span>
                      <span className="font-medium">{module.duration}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
              {/* Table of Contents - Sticky Sidebar */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 space-y-4">
                  <Card className="shadow-card">
                    <CardHeader>
                      <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">
                        Table of Contents
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1">
                      {module.sections.map((section: any, index: number) => (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                        >
                          {moduleProgress[slug]?.sectionsCompleted?.includes(section.id) ? (
                            <Award className="h-4 w-4 flex-shrink-0 text-primary" />
                          ) : (
                            <div className="h-4 w-4 flex-shrink-0 rounded-full border-2 border-muted-foreground/30" />
                          )}
                          <span className="line-clamp-2">{section.title}</span>
                        </a>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Module Stats */}
                  <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 shadow-card">
                    <CardContent className="p-4">
                      <div className="space-y-3 text-center">
                        <div>
                          <div className="text-3xl font-bold text-primary">{progress}%</div>
                          <div className="text-xs text-muted-foreground">Complete</div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {moduleProgress[slug]?.sectionsCompleted?.length || 0} of {module.sections.length} sections
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </aside>

              {/* Main Content */}
              <div className="space-y-8">
                {module.sections.map((section: any, index: number) => (
                  <Card key={section.id} id={section.id} className="scroll-mt-24 overflow-hidden shadow-card">
                    <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                      <CardTitle className="flex items-center justify-between">
                        <span className="text-xl">
                          <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                            {index + 1}
                          </span>
                          {section.title}
                        </span>
                        {moduleProgress[slug]?.sectionsCompleted?.includes(section.id) && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                            <Award className="mr-1 h-3 w-3" />
                            Completed
                          </Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                  <CardContent className="prose prose-lg prose-gray max-w-none px-6 py-8 dark:prose-invert">
                    <div className="space-y-8">
                      {section.content.map((item: any, itemIndex: number) => {
                        switch (item.type) {
                          case "heading":
                            return (
                              <motion.h3
                                key={itemIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className="mb-4 mt-8 text-2xl font-bold leading-tight text-foreground first:mt-0"
                              >
                                {item.text}
                              </motion.h3>
                            );
                          case "paragraph":
                            return (
                              <motion.p
                                key={itemIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className="my-4 text-base leading-relaxed text-foreground/90"
                              >
                                {item.text}
                              </motion.p>
                            );
                          case "list":
                            return (
                              <motion.ul
                                key={itemIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className="my-6 space-y-3 pl-6"
                              >
                                {item.items.map((listItem: string, i: number) => (
                                  <li key={i} className="relative pl-2 text-base leading-relaxed text-foreground/90">
                                    <span className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
                                    <span dangerouslySetInnerHTML={{ __html: listItem.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>') }} />
                                  </li>
                                ))}
                              </motion.ul>
                            );
                          case "steps":
                            return (
                              <motion.ol
                                key={itemIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className="my-6 space-y-4 pl-8"
                              >
                                {item.items.map((step: string, i: number) => (
                                  <li key={i} className="relative text-base leading-relaxed text-foreground/90">
                                    <span className="absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                      {i + 1}
                                    </span>
                                    {step}
                                  </li>
                                ))}
                              </motion.ol>
                            );
                          case "callout":
                            const colors = {
                              info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-100",
                              warning: "bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950 dark:border-amber-800 dark:text-amber-100",
                              danger: "bg-red-50 border-red-200 text-red-900 dark:bg-red-950 dark:border-red-800 dark:text-red-100",
                              success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-950 dark:border-green-800 dark:text-green-100",
                              tip: "bg-purple-50 border-purple-200 text-purple-900 dark:bg-purple-950 dark:border-purple-800 dark:text-purple-100",
                            };
                            const icons = {
                              info: "ℹ️",
                              warning: "⚠️",
                              danger: "🚨",
                              success: "✅",
                              tip: "💡",
                            };
                            return (
                              <motion.div
                                key={itemIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className={`my-6 rounded-xl border-l-4 p-6 shadow-sm ${colors[item.variant as keyof typeof colors] || colors.info}`}
                              >
                                <div className="flex gap-3">
                                  <span className="text-2xl">{icons[item.variant as keyof typeof icons] || icons.info}</span>
                                  <p className="flex-1 text-base leading-relaxed">{item.text}</p>
                                </div>
                              </motion.div>
                            );
                          case "image-placeholder":
                            return (
                              <motion.div
                                key={itemIndex}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: itemIndex * 0.05 }}
                                className="my-10 overflow-hidden rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5 p-12 text-center shadow-soft"
                              >
                                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
                                  <BookOpen className="h-16 w-16 text-primary" />
                                </div>
                                <p className="mb-2 text-lg font-semibold text-foreground">{item.alt}</p>
                                {item.caption && (
                                  <p className="text-sm text-muted-foreground">{item.caption}</p>
                                )}
                                <div className="mt-4 text-xs text-muted-foreground/70">
                                  [Image placeholder - Replace with actual instrument photo]
                                </div>
                              </motion.div>
                            );
                          default:
                            return null;
                        }
                      })}
                    </div>
                    
                    <div className="mt-10 flex justify-between border-t border-border pt-6">
                      <div className="text-sm text-muted-foreground">
                        Section {index + 1} of {module.sections.length}
                      </div>
                      <Button
                        onClick={() => handleMarkProgress(section.id)}
                        disabled={moduleProgress[slug]?.sectionsCompleted?.includes(section.id)}
                        size="lg"
                        className="min-w-[200px]"
                      >
                        {moduleProgress[slug]?.sectionsCompleted?.includes(section.id) ? (
                          <>
                            <Award className="mr-2 h-4 w-4" />
                            Section Completed
                          </>
                        ) : (
                          <>
                            Mark as Complete
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              </div>
            </div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-16"
            >
              <h2 className="mb-6 text-2xl font-bold text-foreground">Continue Learning</h2>
              <div className="grid gap-6 sm:grid-cols-3">
                <Link href={`/quiz/${slug}`}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Card className="cursor-pointer border-2 border-transparent shadow-card transition-all hover:border-primary hover:shadow-elevated">
                      <CardContent className="p-6">
                        <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
                          <Brain className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold">Take Quiz</h3>
                        <p className="text-sm text-muted-foreground">
                          Test your understanding with interactive questions
                        </p>
                        <div className="mt-4 flex items-center text-sm font-medium text-primary">
                          Start Quiz
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>

                <Link href={`/flashcards/${slug}`}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Card className="cursor-pointer border-2 border-transparent shadow-card transition-all hover:border-accent hover:shadow-elevated">
                      <CardContent className="p-6">
                        <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-accent/10 to-secondary/10 p-4">
                          <FileText className="h-8 w-8 text-accent" />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold">Flashcards</h3>
                        <p className="text-sm text-muted-foreground">
                          Review key concepts with interactive flashcards
                        </p>
                        <div className="mt-4 flex items-center text-sm font-medium text-accent">
                          Study Now
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>

                <Link href="/scenarios">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Card className="cursor-pointer border-2 border-transparent shadow-card transition-all hover:border-mint hover:shadow-elevated">
                      <CardContent className="p-6">
                        <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-mint/10 to-secondary/10 p-4">
                          <BookOpen className="h-8 w-8 text-mint" />
                        </div>
                        <h3 className="mb-2 text-lg font-semibold">Scenarios</h3>
                        <p className="text-sm text-muted-foreground">
                          Apply knowledge in real-world situations
                        </p>
                        <div className="mt-4 flex items-center text-sm font-medium text-mint">
                          View Scenarios
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="mt-16 flex items-center justify-between border-t border-border pt-8">
              {prevModule ? (
                <Link href={`/modules/${prevModule}`}>
                  <Button variant="outline" size="lg" className="group">
                    <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Previous Module
                  </Button>
                </Link>
              ) : (
                <div />
              )}

              {nextModule && progress >= 80 ? (
                <Link href={`/modules/${nextModule}`}>
                  <Button size="lg" className="group">
                    Next Module
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              ) : nextModule ? (
                <div className="text-right">
                  <Button size="lg" disabled>
                    Next Module
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Complete 80% to unlock
                  </p>
                </div>
              ) : (
                <Link href="/progress">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    <Award className="mr-2 h-4 w-4" />
                    View Certificate
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

