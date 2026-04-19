import { OpenRouter } from "@openrouter/sdk";

let client: OpenRouter | null = null;

export function getOpenRouterOrThrow(): OpenRouter {
  const key = process.env.OPENROUTER_API_KEY?.trim();
  if (!key) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }
  if (!client) {
    client = new OpenRouter({ apiKey: key });
  }
  return client;
}
