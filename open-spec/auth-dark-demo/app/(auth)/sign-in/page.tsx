import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignInForm } from "@/components/auth/SignInForm";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 dark:bg-background">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <AuthCard
        title="Welcome back"
        subtitle="Sign in to your account to continue"
      >
        <SignInForm />

        <p className="mt-6 text-center text-sm text-foreground/60 dark:text-foreground/60">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-primary underline-offset-4 hover:underline dark:text-primary"
          >
            Sign up
          </Link>
        </p>
      </AuthCard>
    </main>
  );
}
