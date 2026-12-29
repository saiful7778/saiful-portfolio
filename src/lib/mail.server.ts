import * as msg from "#paraglide/messages";
import { env as runtimeEnv } from "cloudflare:workers";

import { createMailFactory } from "#/mail";
import type { MailService } from "#/mail/services/mail.service";

import { getDb } from "./db.server";
import { env } from "./env";

let mail: MailService | undefined;

export function getMail(): MailService {
  if (mail) return mail;

  mail = createMailFactory({
    database: getDb(),
    queue: runtimeEnv.MAIL_QUEUE,
    mailConfig: {
      appName: msg.site_name(),
      supportMail: env.VITE_SUPPORT_MAIL,
      systemMail: env.VITE_SYSTEM_MAIL,
    },
  });

  return mail;
}
