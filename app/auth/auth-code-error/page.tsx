import Link from "next/link";
import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <MarketingNav />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 pb-24 pt-32">
        <div className="rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-sm">
          <h1 className="mb-2 font-headline text-2xl font-extrabold text-primary">Sign-in link did not work</h1>
          <p className="mb-6 text-sm text-on-surface-variant">
            The confirmation link may have expired, or the redirect URL is not allowlisted in your Supabase project.
            Add <code className="rounded bg-surface-container px-1 text-xs">/auth/callback</code> under Authentication →
            URL Configuration → Redirect URLs, then request a new email or sign in with your password.
          </p>
          <Link
            href="/login"
            className="inline-block rounded-xl bg-primary px-6 py-3 font-headline text-sm font-bold text-white hover:opacity-90"
          >
            Back to sign in
          </Link>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
