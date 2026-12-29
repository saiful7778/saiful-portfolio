import { paraglideMiddleware } from "#paraglide/server";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { lowercaseUrl } from "#/lib/lowercase-url";
import { isRateLimited } from "#/lib/rate-limit";
import { withSecurityHeaders } from "#/lib/security-headers";

import { getDb } from "./lib/db.server";
import { env } from "./lib/env";
import { queueLog } from "./lib/logger.server";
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

    const response = await paraglideMiddleware(req, () => handler.fetch(req));
    return withSecurityHeaders(response);
  },
});

const MAIL_QUEUES = new Set(["MAIL_QUEUE"]);

export default {
  fetch(request) {
    return serverEntry.fetch(request);
  },
  async queue(batch): Promise<void> {
    if (!MAIL_QUEUES.has(batch.queue)) {
      queueLog.warn({ queue: batch.queue }, "queue.unknown");
      return;
    }

    await bindMailQueue({
      db: getDb(),
      logger: queueLog,
      mailTransportConfig: {
        resendApiKey: env.RESEND_API_KEY,
        resendBaseUrl: env.RESEND_BASE_URL,
      },
    }).handleBatch(batch);
  },
} satisfies ExportedHandler<Env>;
