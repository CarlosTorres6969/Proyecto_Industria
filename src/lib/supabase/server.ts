import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getServerEnv, publicEnv } from "@/env";
import type { Database } from "@/types/database";

export type ServerSupabaseClient = SupabaseClient<Database>;

export const createServerSupabaseClient = (): ServerSupabaseClient | null => {
  const url = publicEnv.NEXT_PUBLIC_SUPABASE_URL;
  const serverEnv = getServerEnv();
  const key =
    serverEnv.SUPABASE_SERVICE_ROLE_KEY ??
    publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};
