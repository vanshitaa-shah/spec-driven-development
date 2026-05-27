"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 dark:bg-background">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 text-center dark:border-border dark:bg-card">
        <h2 className="text-lg font-semibold text-foreground dark:text-foreground">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-foreground/60 dark:text-foreground/60">
          {error.message ?? "An unexpected error occurred."}
        </p>
        <button
          onClick={reset}
          className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
