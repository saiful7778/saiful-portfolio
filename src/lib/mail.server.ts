import * as msg from "#paraglide/messages";
import { env as workerEnv } from "cloudflare:workers";

import { createMailFactory } from "#/mail";

import { env } from "./env";

export const mail = createMailFactory(workerEnv, {
  appName: msg.site_name(),
  supportMail: env.VITE_SUPPORT_MAIL,
  systemMail: env.VITE_SYSTEM_MAIL,
});
