import { createBrowserClient } from "@supabase/ssr";
import { readSupabaseEnv } from "./env";

export function createClient() {
  const { url, key } = readSupabaseEnv();

  return createBrowserClient(url, key);
}