import { createFileRoute } from "@tanstack/react-router";

import { getApiMessages } from "#/constant/apiMessage";
import { applyResendEvent } from "#/mail/resend";

import { createResendWebhookHandler } from "./-webhook.utils";

export const Route = createFileRoute("/api/mail/resend/event")({
  server: {
    handlers: {
      POST: createResendWebhookHandler(
        "RESEND_EVENT_WEBHOOK_SECRET",
        async ({ event, emailService }) => {
          const outcome = await applyResendEvent(event, emailService);

          return {
            message: outcome.handled
              ? getApiMessages().GENERAL.RESEND.COMPLETED
              : getApiMessages().GENERAL.RESEND.IGNORED,
            data: outcome,
          };
        }
      ),
    },
  },
});
