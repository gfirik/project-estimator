"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <div className="rounded-full bg-destructive/10 p-6">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">
            Something went wrong!
          </h1>
          <p className="text-sm text-muted-foreground">
            We encountered an unexpected error. Don't worry, your data is safe in
            your browser's local storage.
          </p>
        </div>

        {error.message && (
          <div className="rounded-lg border bg-muted/50 p-4 text-left">
            <p className="text-xs font-mono text-muted-foreground">
              {error.message}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>

          <button
            onClick={() => window.location.href = "/"}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
          >
            Go to home
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          If this problem persists, try clearing your browser cache or contact
          support.
        </p>
      </div>
    </div>
  );
}
