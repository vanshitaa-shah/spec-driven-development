import { Navbar } from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const metadata = user?.user_metadata as Record<string, unknown> | null;
  const metadataName = metadata?.full_name;
  const fullName =
    typeof metadataName === "string" && metadataName.trim().length > 0
      ? metadataName
      : user?.email ?? "User";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar fullName={fullName} />
      <main className="flex flex-1 items-center justify-center p-8">
        <section className="w-full max-w-xl rounded-2xl border border-card-border bg-card p-8 text-center shadow-md">
          <h1 className="text-3xl font-semibold text-foreground">Welcome, {fullName}</h1>
          <p className="mt-3 text-sm text-foreground opacity-70">{user?.email ?? "No email available"}</p>
        </section>
      </main>
    </div>
  );
}
