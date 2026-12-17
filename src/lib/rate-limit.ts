import { env } from "cloudflare:workers";

// Subresource fetches are skipped: only documents/API calls are worth counting.
const SUBRESOURCE = new Set([
  "script",
  "style",
  "image",
  "font",
  "manifest",
  "audio",
  "video",
  "track",
  "embed",
  "object",
  "iframe",
]);

export async function isRateLimited(req: Request): Promise<boolean> {
  const dest = req.headers.get("sec-fetch-dest");
  if (dest && SUBRESOURCE.has(dest)) return false;

  // Fail open without a client IP so all visitors never share one counter.
  const ip = req.headers.get("cf-connecting-ip");
  if (!ip) return false;

  const { success } = await env.RATE_LIMITER.limit({ key: ip });
  return !success;
}
