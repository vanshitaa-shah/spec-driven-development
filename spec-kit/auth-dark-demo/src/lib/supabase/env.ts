type SupabaseEnv = {
  url: string;
  anonKey: string;
};

function normalizeSupabaseUrl(rawUrl: string): string {
  let parsed: URL;

  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL is not a valid URL. Use the project URL format: https://<project-ref>.supabase.co"
    );
  }

  if (parsed.pathname !== "/" && parsed.pathname !== "") {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL must be the project base URL only (no path). Example: https://<project-ref>.supabase.co"
    );
  }

  return `${parsed.origin}`;
}

export function getSupabaseEnv(): SupabaseEnv {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!rawUrl) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL in environment");
  }

  if (!anonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY in environment");
  }

  return {
    url: normalizeSupabaseUrl(rawUrl),
    anonKey,
  };
}