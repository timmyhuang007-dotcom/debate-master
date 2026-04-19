"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupAction, type SignupFormState } from "./actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signupAction, null as SignupFormState);

  return (
    <form action={formAction} className="space-y-6">
      {state?.needsEmailConfirmation && (
        <p className="rounded-lg bg-secondary-container/30 px-3 py-2 text-sm text-on-surface">
          Check your email and click the confirmation link. After that you can sign in here with the same password.
        </p>
      )}
      {state?.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {state.error}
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
          required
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
          autoComplete="new-password"
          required
          minLength={6}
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
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className="text-center text-xs text-outline">
        Already have an account?{" "}
        <Link className="font-bold text-secondary underline" href="/login">
          Sign in
        </Link>
      </p>
    </form>
  );
}
