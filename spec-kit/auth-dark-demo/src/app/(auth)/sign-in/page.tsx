import Link from "next/link";
import { SignInForm } from "@/components/auth/SignInForm";
import { SignInSuccessToast } from "@/components/auth/SignInSuccessToast";

type SignInPageProps = {
  searchParams: Promise<{ success?: string }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { success } = await searchParams;

  return (
    <section className="w-full max-w-md rounded-2xl border border-card-border bg-card p-8 shadow-md dark:border-card-border dark:bg-card">
      <SignInSuccessToast show={success === "1"} />
      <h1 className="mb-6 text-2xl font-semibold text-foreground dark:text-foreground">Welcome back</h1>
      <SignInForm />
      <p className="mt-4 text-center text-sm text-foreground dark:text-foreground">
        New account?{" "}
        <Link href="/sign-up" className="font-medium text-primary hover:text-primary-hover">
          Sign up
        </Link>
      </p>
    </section>
  );
}
