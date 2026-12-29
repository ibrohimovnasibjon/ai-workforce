import { createServerClient } from "@supabase/ssr";
import { readSupabaseEnv } from "./env";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  const { url, key } = readSupabaseEnv();

  return createServerClient(
    url,
    key,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Component ichida cookie yozish cheklanishi mumkin.
          }
        },
      },
    }
  );
}