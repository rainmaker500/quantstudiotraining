"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flashcard } from "@/data/flashcards";
import { FlashcardItem } from "./FlashcardItem";
import { FlashcardProgress } from "./FlashcardProgress";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  Shuffle, 
  CheckCircle2, 
  RotateCcw,
  BookOpen
} from "lucide-react";

interface FlashcardDeckProps {
  cards: Flashcard[];
  moduleId: string;
  onMastered?: (cardId: string) => void;
  onReview?: (cardId: string) => void;
}

export function FlashcardDeck({ cards, moduleId, onMastered, onReview }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [masteredCards, setMasteredCards] = useState<Set<string>>(new Set());
  const [reviewCards, setReviewCards] = useState<Set<string>>(new Set());
  const [shuffled, setShuffled] = useState(false);
  const [deckCards, setDeckCards] = useState(cards);

  const currentCard = deckCards[currentIndex];
  const progress = ((currentIndex + 1) / deckCards.length) * 100;

  const handleNext = () => {
    if (currentIndex < deckCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleShuffle = () => {
    const shuffledCards = [...deckCards].sort(() => Math.random() - 0.5);
    setDeckCards(shuffledCards);
    setCurrentIndex(0);
    setShuffled(true);
  };

  const handleReset = () => {
    setDeckCards(cards);
    setCurrentIndex(0);
    setMasteredCards(new Set());
    setReviewCards(new Set());
    setShuffled(false);
  };

  const handleMastered = () => {
    const newMastered = new Set(masteredCards);
    newMastered.add(currentCard.id);
    setMasteredCards(newMastered);
    onMastered?.(currentCard.id);
    
    if (currentIndex < deckCards.length - 1) {
      handleNext();
    }
  };

  const handleNeedReview = () => {
    const newReview = new Set(reviewCards);
    newReview.add(currentCard.id);
    setReviewCards(newReview);
    onReview?.(currentCard.id);
    
    if (currentIndex < deckCards.length - 1) {
      handleNext();
    }
  };

  const isCardMastered = masteredCards.has(currentCard.id);
  const isCardReview = reviewCards.has(currentCard.id);

  return (
    <div className="space-y-6">
      {/* Progress */}
      <FlashcardProgress
        current={currentIndex + 1}
        total={deckCards.length}
        mastered={masteredCards.size}
        review={reviewCards.size}
      />

      {/* Flashcard */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <FlashcardItem card={currentCard} />
          </motion.div>
        </AnimatePresence>

        {/* Card Status Badges */}
        <div className="mt-4 flex justify-center gap-2">
          {isCardMastered && (
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Mastered
            </Badge>
          )}
          {isCardReview && (
            <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100">
              <BookOpen className="mr-1 h-3 w-3" />
              Review Again
            </Badge>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          variant="outline"
          size="lg"
          onClick={handleNeedReview}
          className="w-full"
          disabled={isCardReview}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Review Again
        </Button>
        <Button
          size="lg"
          onClick={handleMastered}
          className="w-full bg-green-600 hover:bg-green-700"
          disabled={isCardMastered}
        >
          <CheckCircle2 className="mr-2 h-4 w-4" />
          I Know This
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex-1"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleShuffle}
            title="Shuffle deck"
          >
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleReset}
            title="Reset progress"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <Button
          variant="outline"
          onClick={handleNext}
          disabled={currentIndex === deckCards.length - 1}
          className="flex-1"
        >
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Completion Message */}
      {currentIndex === deckCards.length - 1 && masteredCards.size + reviewCards.size === deckCards.length && (
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
          <CardContent className="p-6 text-center">
            <h3 className="mb-2 text-xl font-bold">Deck Complete!</h3>
            <p className="mb-4 text-muted-foreground">
              You've reviewed all {deckCards.length} flashcards.
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <div>
                <div className="text-2xl font-bold text-green-600">{masteredCards.size}</div>
                <div className="text-muted-foreground">Mastered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">{reviewCards.size}</div>
                <div className="text-muted-foreground">To Review</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

