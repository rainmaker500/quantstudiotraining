"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cardHover } from "@/lib/animations";
import { Clock, CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";

interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  duration: string;
  progress: number;
  isLocked: boolean;
  isCompleted: boolean;
  color: "purple" | "pink" | "mint";
}

const colorStyles = {
  purple: "from-primary/20 to-secondary/20 border-primary/30",
  pink: "from-accent/20 to-secondary/20 border-accent/30",
  mint: "from-mint/20 to-secondary/20 border-mint/30",
};

const iconBgStyles = {
  purple: "bg-primary/10 text-primary",
  pink: "bg-accent/10 text-accent",
  mint: "bg-mint/10 text-mint",
};

export function ModuleCard({
  id,
  title,
  description,
  duration,
  progress,
  isLocked,
  isCompleted,
  color,
}: ModuleCardProps) {
  const content = (
    <Card className={`overflow-hidden bg-gradient-to-br ${colorStyles[color]} shadow-card hover:shadow-elevated transition-all duration-300`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl font-semibold">{title}</CardTitle>
          {isCompleted && (
            <Badge className="bg-primary/10 text-primary border-primary/30">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Completed
            </Badge>
          )}
          {isLocked && (
            <Badge variant="secondary" className="opacity-60">
              <Lock className="w-3 h-3 mr-1" />
              Locked
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
          <div className={`p-2 rounded-lg ${iconBgStyles[color]}`}>
            <Clock className="w-4 h-4" />
          </div>
          <span>{duration}</span>
        </div>

        {!isLocked && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );

  if (isLocked) {
    return (
      <motion.div
        variants={cardHover}
        initial="rest"
        whileHover="rest"
        className="opacity-60 cursor-not-allowed"
      >
        {content}
      </motion.div>
    );
  }

  return (
    <Link href={`/modules/${id}`}>
      <motion.div
        variants={cardHover}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
      >
        {content}
      </motion.div>
    </Link>
  );
}

