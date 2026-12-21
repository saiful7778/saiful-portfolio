/**
 * 301 target for a path requested with uppercase letters, or null when the path
 * is already lowercase. Routes are lowercase; assets carry case-sensitive hashes
 * and TanStack server-function paths carry case-sensitive base64 ids, so those
 * paths are left alone.
 */
export function lowercaseUrl(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const { pathname } = url;

  if (!/[A-Z]/.test(pathname)) return null;
  if (
    pathname.startsWith("/assets/") ||
    pathname.toLowerCase().startsWith("/_serverfn/") ||
    /\.[a-z0-9]+$/i.test(pathname)
  )
    return null;

  url.pathname = pathname.toLowerCase();
  return url.href;
}
