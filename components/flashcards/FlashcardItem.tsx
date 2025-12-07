"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Flashcard } from "@/data/flashcards";
import { Card } from "@/components/ui/card";
import { RotateCw } from "lucide-react";

interface FlashcardItemProps {
  card: Flashcard;
  onFlip?: () => void;
}

export function FlashcardItem({ card, onFlip }: FlashcardItemProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
    onFlip?.();
  };

  return (
    <div className="perspective-1000 relative h-[400px] w-full cursor-pointer" onClick={handleClick}>
      <motion.div
        className="relative h-full w-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <Card
          className="absolute inset-0 flex flex-col items-center justify-center p-8 shadow-elevated"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <div className="mb-6 rounded-full bg-primary/10 p-4">
            <RotateCw className="h-8 w-8 text-primary" />
          </div>
          <h3 className="mb-4 text-center text-2xl font-bold text-foreground">
            {card.front}
          </h3>
          <p className="text-center text-sm text-muted-foreground">
            Click to reveal answer
          </p>
        </Card>

        {/* Back of card */}
        <Card
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-8 shadow-elevated"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="mb-6 rounded-full bg-primary/10 p-4">
            <RotateCw className="h-8 w-8 text-primary" />
          </div>
          <p className="mb-6 text-center text-lg text-foreground">
            {card.back}
          </p>
          <div className="rounded-full bg-primary/10 px-4 py-1 text-sm text-primary">
            {card.category}
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Click to flip back
          </p>
        </Card>
      </motion.div>
    </div>
  );
}

