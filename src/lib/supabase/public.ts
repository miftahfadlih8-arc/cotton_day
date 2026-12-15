import { createClient } from "@supabase/supabase-js";

// Client tanpa sesi untuk membaca konten publik (aman dipakai di dalam "use cache")
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
