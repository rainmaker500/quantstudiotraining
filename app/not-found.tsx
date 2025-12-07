import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-elevated">
        <CardContent className="p-12 text-center">
          <div className="mb-6 inline-flex items-center justify-center rounded-full bg-primary/10 p-6">
            <FileQuestion className="h-12 w-12 text-primary" />
          </div>
          <h1 className="mb-2 text-4xl font-bold">404</h1>
          <h2 className="mb-2 text-2xl font-semibold">Page Not Found</h2>
          <p className="mb-6 text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/">
              <Button size="lg">Go Home</Button>
            </Link>
            <Link href="/modules">
              <Button variant="outline" size="lg">
                View Modules
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

