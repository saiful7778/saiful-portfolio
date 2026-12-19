import { createFileRoute } from "@tanstack/react-router";

import { getApiMessages } from "#/constant/apiMessage";
import { applyResendInboundEvent } from "#/mail/resend";

import { createResendWebhookHandler } from "./-webhook.utils";

export const Route = createFileRoute("/api/mail/resend/inbound")({
  server: {
    handlers: {
      POST: createResendWebhookHandler(
        "RESEND_INBOUND_WEBHOOK_SECRET",
        async ({ event, emailService, database }) => ({
          message: getApiMessages().GENERAL.RESEND.COMPLETED,
          data: await applyResendInboundEvent(event, emailService, database),
        })
      ),
    },
  },
});
