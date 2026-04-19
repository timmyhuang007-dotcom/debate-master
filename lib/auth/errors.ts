import type { AuthError } from "@supabase/supabase-js";

/** Map Supabase Auth errors to clearer copy for the login form. */
export function mapLoginError(error: Pick<AuthError, "message" | "code">): string {
  const code = error.code;
  const m = error.message.toLowerCase();

  if (code === "email_not_confirmed") {
    return "This email is not confirmed yet. Open the link Supabase sent you, or use “Resend confirmation email” below.";
  }

  if (m.includes("email not confirmed")) {
    return "Confirm your email before signing in. Check your inbox, or use “Resend confirmation email” below.";
  }

  if (
    code === "invalid_credentials" ||
    m.includes("invalid login credentials") ||
    m.includes("invalid_credentials")
  ) {
    return "Wrong email or password, or no account for this email. Use the exact email you signed up with (the placeholder is not a real account). If you just registered, confirm your email first.";
  }

  if (m.includes("too many requests") || code === "over_request_rate_limit") {
    return "Too many attempts. Wait a minute and try again.";
  }

  return error.message;
}
