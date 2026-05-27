"use client";

import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export function Input({ id, label, error, className = "", ...rest }: InputProps) {
  const errorClass = error ? "border-error focus:ring-error" : "";

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-lg border border-input-border bg-input px-3 py-2 text-foreground placeholder:text-foreground placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary ${errorClass} ${className}`}
        {...rest}
      />
      {error ? <p className="mt-1 text-sm text-error">{error}</p> : null}
    </div>
  );
}
