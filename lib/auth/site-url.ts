import { headers } from "next/headers";

/**
 * Base URL for the current request (server). Used for email confirmation / OAuth redirects.
 * Set NEXT_PUBLIC_SITE_URL in production if reverse proxies omit Host headers.
 */
export async function getRequestOrigin(): Promise<string> {
  const h = await headers();
  const proto = (h.get("x-forwarded-proto") ?? "http").split(",")[0]?.trim() ?? "http";
  const host = (h.get("x-forwarded-host") ?? h.get("host"))?.split(",")[0]?.trim();
  if (host) {
    return `${proto}://${host}`;
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (site) {
    return site;
  }
  return "http://localhost:3000";
}
