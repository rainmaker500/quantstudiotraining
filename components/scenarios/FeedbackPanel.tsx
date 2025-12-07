"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";

interface FeedbackPanelProps {
  isCorrect: boolean;
  feedback: string;
  onNext: () => void;
  isLastStep: boolean;
}

export function FeedbackPanel({ isCorrect, feedback, onNext, isLastStep }: FeedbackPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card
        className={`border-l-4 shadow-card ${
          isCorrect
            ? "border-green-500 bg-green-50 dark:bg-green-950"
            : "border-red-500 bg-red-50 dark:bg-red-950"
        }`}
      >
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
                  Correct Decision!
                </h3>
              </>
            ) : (
              <>
                <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                <h3 className="text-lg font-semibold text-red-900 dark:text-red-100">
                  Not the Best Choice
                </h3>
              </>
            )}
          </div>
          
          <p className={`mb-6 ${
            isCorrect 
              ? "text-green-800 dark:text-green-200" 
              : "text-red-800 dark:text-red-200"
          }`}>
            {feedback}
          </p>

          <Button onClick={onNext} className="w-full sm:w-auto">
            {isLastStep ? "Complete Scenario" : "Continue"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

