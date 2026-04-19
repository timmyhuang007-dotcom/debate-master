"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { loginAction, resendConfirmationAction, type AuthFormState } from "./actions";

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const registered = searchParams.get("registered");

  const [state, formAction, pending] = useActionState(loginAction, null as AuthFormState);
  const [resendState, resendFormAction, resendPending] = useActionState(
    resendConfirmationAction,
    null as AuthFormState,
  );

  const showError = state?.error ?? resendState?.error;
  const showSuccess = resendState?.success;

  return (
    <form action={formAction} className="space-y-6">
      <input name="next" type="hidden" value={next} />
      {registered === "1" && (
        <p className="rounded-lg bg-secondary-container/30 px-3 py-2 text-sm text-on-surface">
          Account ready — sign in with the email and password you used on sign up.
        </p>
      )}
      {showSuccess && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-900" role="status">
          {showSuccess}
        </p>
      )}
      {showError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {showError}
        </p>
      )}
      <div className="flex flex-col gap-1">
        <label className="font-label text-xs uppercase tracking-widest text-outline" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          autoComplete="email"
          className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
          placeholder="you@example.com"
          type="email"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="font-label text-xs uppercase tracking-widest text-outline" htmlFor="pw">
          Password
        </label>
        <input
          id="pw"
          name="password"
          autoComplete="current-password"
          className="border-b-2 border-outline-variant bg-transparent py-2 text-lg outline-none focus:border-primary"
          placeholder="••••••••"
          type="password"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="block w-full rounded-xl bg-primary py-4 text-center font-headline text-lg font-bold text-white hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign In"}
      </button>
      <p className="text-center text-xs text-on-surface-variant">
        Signed up but didn&apos;t get a confirmation link? Fill in your email above, then{" "}
        <button
          type="submit"
          formAction={resendFormAction}
          disabled={resendPending}
          className="font-bold text-secondary underline underline-offset-2 disabled:opacity-50"
        >
          {resendPending ? "Sending…" : "resend confirmation email"}
        </button>
        .
      </p>
      <p className="text-center text-xs text-outline">
        New scholar?{" "}
        <Link className="font-bold text-secondary underline" href="/signup">
          Create an account
        </Link>
      </p>
    </form>
  );
}
