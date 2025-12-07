"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-elevated">
        <CardContent className="p-12 text-center">
          <div className="mb-6 inline-flex items-center justify-center rounded-full bg-red-100 p-6 dark:bg-red-900">
            <AlertCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
          </div>
          <h1 className="mb-2 text-2xl font-bold">Something went wrong!</h1>
          <p className="mb-6 text-muted-foreground">
            An unexpected error occurred. Don't worry, your progress has been saved.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button onClick={reset} size="lg">
              Try Again
            </Button>
            <Button onClick={() => (window.location.href = "/")} variant="outline" size="lg">
              Go Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

