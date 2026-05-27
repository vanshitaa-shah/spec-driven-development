"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  type: "success" | "error";
  onDismiss: () => void;
};

export function Toast({ message, type, onDismiss }: ToastProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onDismiss, 4000);
    return () => window.clearTimeout(timeout);
  }, [onDismiss]);

  const variantClass =
    type === "success"
      ? "bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300"
      : "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300";

  return (
    <div className={`fixed right-4 top-4 z-50 rounded-lg border px-4 py-3 shadow-lg ${variantClass}`}>
      <div className="flex items-start gap-3">
        <p className="text-sm font-medium">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded p-1 text-current/80 hover:text-current"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
