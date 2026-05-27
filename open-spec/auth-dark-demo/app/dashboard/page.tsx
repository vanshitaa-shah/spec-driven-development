import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/ui/Navbar";
import { SignOutButton } from "@/components/auth/SignOutButton";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  const initials = user.email
    ? user.email.slice(0, 2).toUpperCase()
    : "??";

  const shortId = user.id.slice(0, 8);

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Navbar actions={<SignOutButton />} />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-8 dark:border-border dark:bg-card">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground dark:bg-primary dark:text-primary-foreground">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground dark:text-foreground">
                Welcome back!
              </h1>
              <p className="mt-1 text-sm text-foreground/60 dark:text-foreground/60">
                {user.email}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-8 dark:border-border">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-background p-4 dark:bg-background">
                <dt className="text-xs font-medium uppercase tracking-wider text-foreground/50 dark:text-foreground/50">
                  Email
                </dt>
                <dd className="mt-1 truncate text-sm font-medium text-foreground dark:text-foreground">
                  {user.email}
                </dd>
              </div>
              <div className="rounded-xl bg-background p-4 dark:bg-background">
                <dt className="text-xs font-medium uppercase tracking-wider text-foreground/50 dark:text-foreground/50">
                  User ID
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-foreground dark:text-foreground">
                  {shortId}…
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}
