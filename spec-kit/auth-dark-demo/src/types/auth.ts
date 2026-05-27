import type { User } from "@supabase/supabase-js";

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
}

export interface AuthFormState {
  isLoading: boolean;
  error: string | null;
}

export interface ApiSuccess {
  success: true;
}

export interface ApiError {
  error: string;
}

export function mapSupabaseUser(user: User): AuthUser {
  const metadata = user.user_metadata as Record<string, unknown> | null;
  const fullNameValue = metadata?.full_name;

  return {
    id: user.id,
    email: user.email ?? "",
    fullName:
      typeof fullNameValue === "string" && fullNameValue.trim().length > 0
        ? fullNameValue
        : user.email ?? "",
    createdAt: user.created_at,
  };
}
