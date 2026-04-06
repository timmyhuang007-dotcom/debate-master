/**
 * Browser Supabase client — after backend setup:
 * 1. `npm i @supabase/supabase-js @supabase/ssr`
 * 2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
 * 3. `import { createBrowserClient } from "@supabase/ssr"` and return createBrowserClient(url, key)
 */
export function createClient(): unknown {
  throw new Error(
    "Supabase browser client not wired. Install @supabase/ssr + @supabase/supabase-js and implement createClient() in lib/supabase/client.ts.",
  );
}
