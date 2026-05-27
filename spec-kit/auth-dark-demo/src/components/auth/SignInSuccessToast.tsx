"use client";

import { useEffect, useState } from "react";
import { Toast } from "@/components/ui/Toast";

type SignInSuccessToastProps = {
  show: boolean;
};

export function SignInSuccessToast({ show }: SignInSuccessToastProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [show]);

  if (!show || dismissed) {
    return null;
  }

  return (
    <Toast
      message="Account created! Please sign in."
      type="success"
      onDismiss={() => setDismissed(true)}
    />
  );
}
