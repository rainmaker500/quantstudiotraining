"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, BookOpen } from "lucide-react";

interface FlashcardProgressProps {
  current: number;
  total: number;
  mastered: number;
  review: number;
}

export function FlashcardProgress({ current, total, mastered, review }: FlashcardProgressProps) {
  const progress = (current / total) * 100;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">
              Card {current} of {total}
            </h3>
            <p className="text-sm text-muted-foreground">
              {Math.round(progress)}% Complete
            </p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle2 className="h-4 w-4" />
              <span className="font-medium">{mastered}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-600">
              <BookOpen className="h-4 w-4" />
              <span className="font-medium">{review}</span>
            </div>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </CardContent>
    </Card>
  );
}

