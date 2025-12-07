"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  FileText,
  Award,
  X,
  CheckCircle2,
  Circle,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { slideInFromLeft } from "@/lib/animations";

interface Module {
  id: string;
  title: string;
  isCompleted: boolean;
  isLocked: boolean;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  modules: Module[];
}

export function Sidebar({ isOpen, onClose, modules }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/modules", label: "All Modules", icon: BookOpen },
    { href: "/scenarios", label: "Scenarios", icon: FileText },
    { href: "/progress", label: "Progress", icon: Award },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          />

          {/* Sidebar */}
          <motion.aside
            variants={slideInFromLeft}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed left-0 top-0 z-50 h-full w-72 border-r border-border bg-background shadow-elevated md:sticky md:top-16 md:h-[calc(100vh-4rem)]"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4 md:hidden">
              <h2 className="text-lg font-semibold">Navigation</h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <ScrollArea className="h-[calc(100vh-4rem)] md:h-full">
              <div className="space-y-6 p-4">
                {/* Main Navigation */}
                <div className="space-y-1">
                  <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Main
                  </h3>
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link key={item.href} href={item.href} onClick={onClose}>
                        <motion.div
                          whileHover={{ x: 4 }}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>

                <Separator />

                {/* Training Modules */}
                <div className="space-y-1">
                  <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Training Modules
                  </h3>
                  {modules.map((module, index) => {
                    const isActive = pathname === `/modules/${module.id}`;
                    return (
                      <Link
                        key={module.id}
                        href={module.isLocked ? "#" : `/modules/${module.id}`}
                        onClick={module.isLocked ? undefined : onClose}
                      >
                        <motion.div
                          whileHover={module.isLocked ? {} : { x: 4 }}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                            module.isLocked
                              ? "cursor-not-allowed opacity-50"
                              : isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {module.isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          ) : module.isLocked ? (
                            <Lock className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                          <span className="flex-1 truncate">
                            {index + 1}. {module.title}
                          </span>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </ScrollArea>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

