import { paraglideMiddleware } from "#paraglide/server";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { isRateLimited } from "#/lib/rate-limit";
import { withSecurityHeaders } from "#/lib/security-headers";

export default createServerEntry({
  async fetch(req) {
    if (await isRateLimited(req)) {
      return withSecurityHeaders(
        new Response("Too many requests\n", {
          status: 429,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Retry-After": "60",
          },
        })
      );
    }

    const response = await paraglideMiddleware(req, () => handler.fetch(req));
    return withSecurityHeaders(response);
  },
});
