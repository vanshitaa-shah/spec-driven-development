import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { ApiError, ApiSuccess } from "@/types/auth";

export async function POST(): Promise<NextResponse<ApiSuccess | ApiError>> {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign out. Please try again." },
      { status: 500 }
    );
  }
}
