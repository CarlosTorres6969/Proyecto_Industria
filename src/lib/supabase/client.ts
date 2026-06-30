"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { publicEnv } from "@/env";
import type { Database } from "@/types/database";

export type BrowserSupabaseClient = SupabaseClient<Database>;

export const createBrowserSupabaseClient = (): BrowserSupabaseClient | null => {
  const url = publicEnv.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient<Database>(url, anonKey);
};
