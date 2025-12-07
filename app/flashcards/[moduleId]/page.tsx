"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MainLayout } from "@/components/layout/MainLayout";
import { FlashcardDeck } from "@/components/flashcards/FlashcardDeck";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/contexts/ProgressContext";
import { flashcards } from "@/data/flashcards";
import { ArrowLeft, FileText } from "lucide-react";
import { pageTransition } from "@/lib/animations";

export default function FlashcardsPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = use(params);
  const { flashcardProgress, updateFlashcardProgress } = useProgress();
  const moduleFlashcards = flashcards[moduleId];

  if (!moduleFlashcards) {
    return (
      <MainLayout>
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">Flashcards Not Found</h1>
            <Link href="/modules">
              <Button>Back to Modules</Button>
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  const handleMastered = (cardId: string) => {
    const current = flashcardProgress[moduleId] || { mastered: [], reviewing: [] };
    const mastered = [...current.mastered];
    if (!mastered.includes(cardId)) {
      mastered.push(cardId);
    }
    updateFlashcardProgress(moduleId, { mastered });
  };

  const handleReview = (cardId: string) => {
    const current = flashcardProgress[moduleId] || { mastered: [], reviewing: [] };
    const reviewing = [...current.reviewing];
    if (!reviewing.includes(cardId)) {
      reviewing.push(cardId);
    }
    updateFlashcardProgress(moduleId, { reviewing });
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
              <div className="rounded-lg bg-accent/10 p-3">
                <FileText className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{moduleFlashcards.title}</h1>
                <div className="mt-2">
                  <Badge>{moduleFlashcards.cards.length} Flashcards</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flashcards Content */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <FlashcardDeck
              cards={moduleFlashcards.cards}
              moduleId={moduleId}
              onMastered={handleMastered}
              onReview={handleReview}
            />
          </div>
        </section>
      </motion.div>
    </MainLayout>
  );
}

