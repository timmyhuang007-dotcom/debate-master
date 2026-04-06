import Link from "next/link";
import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <MarketingNav />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 pb-24 pt-32">
        <div className="rounded-xl border-t-8 border-primary bg-surface-container-lowest p-10 shadow-sm">
          <h1 className="mb-2 font-headline text-3xl font-extrabold text-primary">Welcome back</h1>
          <p className="mb-8 text-sm text-on-surface-variant">
            Sign in with email, phone, or username and password (mock — connects to Supabase later).
          </p>
          <form className="space-y-6" action="/dashboard">
            <div className="flex flex-col gap-1">
              <label className="font-label text-xs uppercase tracking-widest text-outline" htmlFor="id">
                Email, phone, or username
              </label>
              <input
                id="id"
                autoComplete="username"
                className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                placeholder="scholar@lyceum.edu"
                type="text"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-label text-xs uppercase tracking-widest text-outline" htmlFor="pw">
                Password
              </label>
              <input
                id="pw"
                autoComplete="current-password"
                className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
                placeholder="••••••••"
                type="password"
              />
            </div>
            <Link
              href="/dashboard"
              className="block w-full rounded-xl bg-primary py-4 text-center font-headline text-lg font-bold text-white hover:opacity-90"
            >
              Sign In
            </Link>
            <p className="text-center text-xs text-outline">
              New scholar?{" "}
              <Link className="font-bold text-secondary underline" href="/#join">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
