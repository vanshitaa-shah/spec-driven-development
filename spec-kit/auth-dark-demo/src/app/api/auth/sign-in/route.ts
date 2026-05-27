import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { signInSchema } from "@/lib/validations/sign-in.schema";
import type { ApiError, ApiSuccess } from "@/types/auth";

export async function POST(request: Request): Promise<NextResponse<ApiSuccess | ApiError>> {
  try {
    const payload = await request.json();
    const parsed = signInSchema.safeParse(payload);

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { email, password } = parsed.data;
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.message.toLowerCase().includes("email not confirmed")) {
        return NextResponse.json(
          { error: "Email is not confirmed. Disable email confirmation in Supabase Auth settings or confirm the email first." },
          { status: 422 }
        );
      }
      return NextResponse.json({ error: "Invalid email or password" }, { status: 422 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in. Please try again." },
      { status: 500 }
    );
  }
}
