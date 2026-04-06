/**
 * Server Supabase client — after backend setup, use `createServerClient` from `@supabase/ssr`
 * with Next.js cookies (see Supabase Next.js server guide).
 */
export async function createClient(): Promise<unknown> {
  throw new Error(
    "Supabase server client not wired. Install @supabase/ssr + @supabase/supabase-js and implement createClient() in lib/supabase/server.ts.",
  );
}
