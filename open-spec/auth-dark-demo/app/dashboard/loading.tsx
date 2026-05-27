export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-background dark:bg-background">
      {/* Navbar skeleton */}
      <div className="sticky top-0 z-10 border-b border-border bg-background/80 dark:border-border dark:bg-background/80">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="h-4 w-24 animate-pulse rounded bg-input dark:bg-input" />
          <div className="flex gap-2">
            <div className="h-8 w-20 animate-pulse rounded-lg bg-input dark:bg-input" />
            <div className="h-9 w-9 animate-pulse rounded-lg bg-input dark:bg-input" />
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-8 dark:border-border dark:bg-card">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="h-16 w-16 animate-pulse rounded-full bg-input dark:bg-input" />
            <div className="flex flex-col gap-2">
              <div className="h-7 w-40 animate-pulse rounded bg-input dark:bg-input" />
              <div className="h-4 w-56 animate-pulse rounded bg-input dark:bg-input" />
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-8 dark:border-border">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="rounded-xl bg-background p-4 dark:bg-background"
                >
                  <div className="h-3 w-12 animate-pulse rounded bg-input dark:bg-input" />
                  <div className="mt-2 h-4 w-32 animate-pulse rounded bg-input dark:bg-input" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
