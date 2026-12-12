import { createClient } from "@supabase/supabase-js";

// Eager Supabase client for the hidden /kk admin page only. Public pages use
// the lazy getSupabase() from lib/supabase.ts so supabase-js stays out of
// their initial JavaScript bundle.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
