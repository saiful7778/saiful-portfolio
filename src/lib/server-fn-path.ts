const STALE_BASE = "/_serverfn/";
const SERVER_FN_BASE = "/_serverFn/";

/**
 * Browsers that cached the old 301 still request /_serverfn/; restore TanStack's
 * case-sensitive base so those preloads reach the server-function handler.
 */
export async function restoreServerFnBase(request: Request): Promise<Request> {
  const url = new URL(request.url);
  if (!url.pathname.startsWith(STALE_BASE)) return request;

  url.pathname = SERVER_FN_BASE + url.pathname.slice(STALE_BASE.length);
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  return new Request(url, {
    method: request.method,
    headers: request.headers,
    body: hasBody ? await request.arrayBuffer() : null,
  });
}
