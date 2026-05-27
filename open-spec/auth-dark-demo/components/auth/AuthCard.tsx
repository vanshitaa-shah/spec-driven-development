"use client";

import { motion } from "framer-motion";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm dark:border-border dark:bg-card"
    >
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground dark:text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-sm text-foreground/60 dark:text-foreground/60">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </motion.div>
  );
}
