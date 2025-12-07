"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/common/ProgressRing";

interface NavbarProps {
  overallProgress?: number;
  onMenuToggle?: () => void;
}

export function Navbar({ overallProgress = 0, onMenuToggle }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo and Title */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-soft">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-foreground">
              Studio 7 Flex Training
            </h1>
            <p className="text-xs text-muted-foreground">
              ThermoFisher PCR System
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/modules"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Modules
          </Link>
          <Link
            href="/scenarios"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Scenarios
          </Link>
          <Link
            href="/progress"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Progress
          </Link>
        </div>

        {/* Progress Indicator & Mobile Menu */}
        <div className="flex items-center gap-4">
          {overallProgress > 0 && (
            <Link href="/progress" className="hidden sm:block">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ProgressRing progress={overallProgress} size={48} strokeWidth={4} />
              </motion.div>
            </Link>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

