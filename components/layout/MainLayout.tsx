"use client";

import { useState, useEffect } from "react";
import { useProgress } from "@/contexts/ProgressContext";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

const modules = [
  { id: "introduction", title: "Introduction to Studio 7 Flex" },
  { id: "setup", title: "Machine Setup & Configuration" },
  { id: "respiratory", title: "Respiratory Panel Testing" },
  { id: "uti", title: "UTI Panel Testing" },
  { id: "sti", title: "STI Panel Testing" },
  { id: "maintenance", title: "Maintenance & Calibration" },
  { id: "troubleshooting", title: "Troubleshooting & QC" },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { moduleProgress, overallProgress, isModuleLocked } = useProgress();

  const modulesWithStatus = modules.map((module, index) => ({
    ...module,
    isCompleted: moduleProgress[module.id]?.completed || false,
    isLocked: isModuleLocked(module.id, index),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        overallProgress={overallProgress}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          modules={modulesWithStatus}
        />
        <main className="flex-1 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

