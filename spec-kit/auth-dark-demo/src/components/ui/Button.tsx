"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean;
  children: ReactNode;
};

export function Button({ isLoading = false, children, className = "", disabled, type, ...rest }: ButtonProps) {
  const buttonType = type ?? "button";

  return (
    <button
      type={buttonType}
      className={`w-full rounded-lg bg-primary px-4 py-2 font-medium text-[var(--button-text)] transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      disabled={disabled || isLoading}
      {...rest}
    >
      <span className="inline-flex items-center justify-center gap-2">
        {isLoading ? (
          <svg
            className="h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.3" />
            <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4" />
          </svg>
        ) : null}
        {children}
      </span>
    </button>
  );
}
