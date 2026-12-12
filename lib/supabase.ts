import type { SupabaseClient } from "@supabase/supabase-js";

// Public (anon) Supabase client, loaded lazily. The supabase-js library is
// large, so it is dynamic-imported only when a component actually needs it
// instead of shipping in the initial bundle of every public page (PageSpeed:
// "Reduce unused JavaScript" / network dependency tree). The anon key is
// restricted by Row Level Security: anonymous visitors can only submit
// leads and read active services.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

let clientPromise: Promise<SupabaseClient> | null = null;

export function getSupabase(): Promise<SupabaseClient> {
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey),
    );
  }
  return clientPromise;
}
