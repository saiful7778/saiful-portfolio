import { createDrizzleClient } from "#/db/clients/drizzle-client";

import type { MailConfig } from "./mail.types";
import { MailService } from "./services/mail.service";
import type { IMailService } from "./services/mail.service";

/** Build the mail service bound to this Worker's D1 database and mail queue. */
export function createMailFactory(
  env: Env,
  mailConfig: MailConfig
): IMailService {
  return new MailService({
    database: createDrizzleClient(env.DB),
    queue: env.MAIL_QUEUE,
    mailConfig,
  });
}
