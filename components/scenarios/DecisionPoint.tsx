"use client";

import { motion } from "framer-motion";
import { ScenarioStep } from "@/data/scenarios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface DecisionPointProps {
  step: ScenarioStep;
  selectedOption?: number;
  onChoice: (optionIndex: number) => void;
  disabled?: boolean;
}

export function DecisionPoint({ step, selectedOption, onChoice, disabled }: DecisionPointProps) {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="mb-4 flex items-center gap-2 text-amber-600">
          <AlertCircle className="h-5 w-5" />
          <span className="text-sm font-medium">Decision Point</span>
        </div>
        <CardTitle className="text-xl">{step.description}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {step.options.map((option, index) => {
            const isSelected = selectedOption === index;

            return (
              <motion.button
                key={index}
                onClick={() => !disabled && onChoice(index)}
                disabled={disabled}
                whileHover={{ scale: disabled ? 1 : 1.02 }}
                whileTap={{ scale: disabled ? 1 : 0.98 }}
                className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border hover:border-primary/50"
                } ${disabled ? "cursor-default" : "cursor-pointer"}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 ${
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/30"
                    }`}
                  >
                    {isSelected && <span className="text-xs font-bold">✓</span>}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

