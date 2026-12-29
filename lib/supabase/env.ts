/**
 * Public Supabase settings. Next.js inlines NEXT_PUBLIC_* values only when they
 * are written out in full, so keep the literal process.env references.
 */
export function readSupabaseEnv(
  url = process.env.NEXT_PUBLIC_SUPABASE_URL,
  key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
) {
  if (url && key) return { url, key };
  const missing = [!url && "NEXT_PUBLIC_SUPABASE_URL", !key && "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"].filter(Boolean);
  throw new Error(`Supabase is not configured. Set ${missing.join(" and ")} in .env, then restart or rebuild.`);
}
