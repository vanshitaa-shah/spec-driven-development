"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpFormData } from "@/lib/validations/sign-up.schema";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rootError, setRootError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    mode: "onTouched",
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (values: SignUpFormData) => {
    setRootError(null);

    try {
      const response = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as { success?: true; error?: string };

      if (!response.ok || !data.success) {
        setRootError(data.error ?? "Unable to create account. Please try again.");
        return;
      }

      router.push("/sign-in?success=1");
    } catch {
      setRootError("Unable to connect. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        id="fullName"
        label="Full name"
        placeholder="Jane Doe"
        autoComplete="name"
        error={errors.fullName?.message}
        disabled={isSubmitting}
        {...register("fullName")}
      />

      <Input
        id="email"
        label="Email"
        placeholder="you@example.com"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register("email")}
      />

      <div className="space-y-1">
        <Input
          id="password"
          label="Password"
          placeholder="••••••••"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          error={errors.password?.message}
          disabled={isSubmitting}
          {...register("password")}
        />
        <button
          type="button"
          className="text-xs font-medium text-primary hover:text-primary-hover"
          onClick={() => setShowPassword((current) => !current)}
        >
          {showPassword ? "Hide" : "Show"} password
        </button>
      </div>

      <Input
        id="confirmPassword"
        label="Confirm password"
        placeholder="••••••••"
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        disabled={isSubmitting}
        {...register("confirmPassword")}
      />

      {rootError ? <p className="text-sm text-error dark:text-error">{rootError}</p> : null}

      <Button type="submit" isLoading={isSubmitting}>
        Create Account
      </Button>

      <p className="text-center text-sm text-foreground dark:text-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-primary hover:text-primary-hover">
          Sign in
        </Link>
      </p>
    </form>
  );
}
