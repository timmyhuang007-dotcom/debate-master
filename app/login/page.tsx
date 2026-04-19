import { Suspense } from "react";
import { MarketingFooter } from "@/components/MarketingFooter";
import { MarketingNav } from "@/components/MarketingNav";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <MarketingNav />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-6 pb-24 pt-32">
        <div className="rounded-xl border-t-8 border-primary bg-surface-container-lowest p-10 shadow-sm">
          <h1 className="mb-2 font-headline text-3xl font-extrabold text-primary">Welcome back</h1>
          <p className="mb-8 text-sm text-on-surface-variant">
            Sign in with your email and password. New accounts can be created on the sign-up page.
          </p>
          <Suspense fallback={<p className="text-sm text-on-surface-variant">Loading…</p>}>
            <LoginForm />
          </Suspense>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
