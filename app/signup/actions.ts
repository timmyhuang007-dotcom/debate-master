"use server";

import { getRequestOrigin } from "@/lib/auth/site-url";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export type SignupFormState = {
  error?: string;
  /** Email confirmation required (no session until user clicks link). */
  needsEmailConfirmation?: boolean;
} | null;

export async function signupAction(_prev: SignupFormState, formData: FormData): Promise<SignupFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const origin = await getRequestOrigin();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
    },
  });

  if (error) {
    return { error: mapSignupError(error.message) };
  }

  if (data.session) {
    redirect("/dashboard");
  }

  return { needsEmailConfirmation: true };
}

function mapSignupError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("already registered") || m.includes("user already")) {
    return "That email is already registered. Sign in instead.";
  }
  return message;
}
