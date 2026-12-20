/**
 * 301 target for a path requested with uppercase letters, or null when the path
 * is already lowercase. Routes are lowercase; assets carry case-sensitive hashes,
 * so anything under /assets/ and any file path is left alone.
 */
export function lowercaseUrl(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const { pathname } = url;

  if (!/[A-Z]/.test(pathname)) return null;
  if (pathname.startsWith("/assets/") || /\.[a-z0-9]+$/i.test(pathname))
    return null;

  url.pathname = pathname.toLowerCase();
  return url.href;
}
