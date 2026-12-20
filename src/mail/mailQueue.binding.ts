import { createDrizzleClient } from "#/db/clients/drizzle-client";
import { mailLog } from "#/lib/logger/logger.server";

import { MailQueueProcessor } from "./consumer/mailQueue.consumer";
import { createMailTransport } from "./transport/mailTransport.factory";

export interface MailQueueBinding {
  handleBatch: (batch: MessageBatch<unknown>) => Promise<void>;
}

export function bindMailQueue(env: Env): MailQueueBinding {
  const processor = new MailQueueProcessor(
    createDrizzleClient(env.DB),
    createMailTransport(env),
    mailLog
  );

  return {
    handleBatch: (batch) => processor.handleBatch(batch),
  };
}
