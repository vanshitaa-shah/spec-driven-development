import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AuthCard } from "@/components/auth/AuthCard";
import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 dark:bg-background">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <AuthCard
        title="Create an account"
        subtitle="Enter your details to get started"
      >
        <SignUpForm />

        <p className="mt-6 text-center text-sm text-foreground/60 dark:text-foreground/60">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-primary underline-offset-4 hover:underline dark:text-primary"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </main>
  );
}
