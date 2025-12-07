import { Card, CardContent } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardContent className="p-12 text-center">
          <div className="mb-6 inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <h2 className="text-xl font-semibold">Loading...</h2>
          <p className="mt-2 text-sm text-muted-foreground">Please wait while we load your content</p>
        </CardContent>
      </Card>
    </div>
  );
}

