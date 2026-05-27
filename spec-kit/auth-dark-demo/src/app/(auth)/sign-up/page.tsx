import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <section className="w-full max-w-md rounded-2xl border border-card-border bg-card p-8 shadow-md dark:border-card-border dark:bg-card">
      <h1 className="mb-6 text-2xl font-semibold text-foreground dark:text-foreground">
        Create an account
      </h1>
      <SignUpForm />
    </section>
  );
}
