import { paraglideMiddleware } from "#paraglide/server";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { lowercaseUrl } from "#/lib/lowercase-url";
import { isRateLimited } from "#/lib/rate-limit";
import { withSecurityHeaders } from "#/lib/security-headers";
import { restoreServerFnBase } from "#/lib/server-fn-path";

import { queueLog } from "./lib/logger/logger.server";
import { bindMailQueue } from "./mail";

const serverEntry = createServerEntry({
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

    // Routes are lowercase; a mixed-case path is a duplicate URL, so send it to the canonical one.
    const lowercase = lowercaseUrl(req.url);
    if (lowercase)
      return withSecurityHeaders(
        new Response(null, { status: 301, headers: { Location: lowercase } })
      );

    const request = await restoreServerFnBase(req);
    const response = await paraglideMiddleware(request, () =>
      handler.fetch(request)
    );
    return withSecurityHeaders(response);
  },
});

export default {
  fetch(request) {
    return serverEntry.fetch(request);
  },
  async queue(batch, env): Promise<void> {
    switch (batch.queue) {
      case "mail-queue": {
        await bindMailQueue(env).handleBatch(batch);
        break;
      }

      default:
        queueLog.warn({ queue: batch.queue }, "queue.unknown");
        break;
    }
  },
} satisfies ExportedHandler<Env>;
