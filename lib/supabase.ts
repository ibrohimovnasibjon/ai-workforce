import { createClient } from "@supabase/supabase-js";
import { readSupabaseEnv } from "./supabase/env";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Still created when the module loads, as before. Without settings it is left
// empty, so that `next build` does not crash while prerendering /login and /signup.
const client = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export function getSupabase() {
  if (client) return client;
  readSupabaseEnv(); // throws, naming the missing variable
  throw new Error("Supabase client was not created.");
}
