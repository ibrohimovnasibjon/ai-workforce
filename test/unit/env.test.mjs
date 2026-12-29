import assert from "node:assert/strict";
import { test } from "node:test";

delete process.env.NEXT_PUBLIC_SUPABASE_URL;
delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const { readSupabaseEnv } = await import("../../lib/supabase/env.ts");

test("returns the settings when both are present", () => {
  assert.deepEqual(readSupabaseEnv("https://x.supabase.co", "sb_publishable_x"), { url: "https://x.supabase.co", key: "sb_publishable_x" });
});

test("names every missing variable", () => {
  assert.throws(() => readSupabaseEnv(), /NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
  assert.throws(() => readSupabaseEnv("https://x.supabase.co", ""), /Set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in/);
});
