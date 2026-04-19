export type ModelRole = "debate" | "moderator";

function trimEnv(s: string | undefined): string | undefined {
  const t = s?.trim();
  return t || undefined;
}

/** Comma-separated model ids from OPENROUTER_MODEL_ALLOWLIST */
export function parseAllowlist(raw: string | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

/**
 * Resolves which OpenRouter model id to use. Optional client `requested` is honored only when
 * OPENROUTER_MODEL_ALLOWLIST is set and contains that id; otherwise the role default env is used.
 */
export function resolveModelId(role: ModelRole, requested?: string | null): string {
  const defaultDebate =
    trimEnv(process.env.OPENROUTER_MODEL_DEBATE) ?? trimEnv(process.env.OPENROUTER_MODEL) ?? "openai/gpt-4o-mini";
  const defaultModerator =
    trimEnv(process.env.OPENROUTER_MODEL_MODERATOR) ?? trimEnv(process.env.OPENROUTER_MODEL) ?? "openai/gpt-4o-mini";
  const fallback = role === "moderator" ? defaultModerator : defaultDebate;

  const allowlist = parseAllowlist(process.env.OPENROUTER_MODEL_ALLOWLIST);
  const req = trimEnv(requested ?? undefined);
  if (req && allowlist.length > 0 && allowlist.includes(req)) {
    return req;
  }
  return fallback;
}
