import type { ReactElement } from "react";

import * as msg from "#paraglide/messages";
import { locales } from "#paraglide/runtime";
import { render } from "react-email";
import { describe, expect, it } from "vitest";

import type { AppLocale } from "#/lib/i18n";

import {
  AccountLockedMail,
  ContactAlertMail,
  ContactReceivedMail,
  EmailVerificationMail,
  NewDeviceLoginMail,
  NotificationMail,
  PasswordChangedMail,
  ResetPasswordMail,
  RoleChangedMail,
  SuspiciousLoginMail,
  WelcomeMail,
} from ".";

const base = {
  userName: "Jane",
  name: "Jane",
  appName: "Portfolio",
  supportMail: "hi@example.com",
  subject: "Hello",
  message: "Message body",
};

const templates: Array<
  [string, (locale: AppLocale) => ReactElement, { greets?: boolean }?]
> = [
  [
    "welcome",
    (locale) => (
      <WelcomeMail {...base} dashboardUrl="/dashboard" locale={locale} />
    ),
  ],
  [
    "verify",
    (locale) => (
      <EmailVerificationMail {...base} verifyUrl="/verify" locale={locale} />
    ),
  ],
  [
    "reset",
    (locale) => (
      <ResetPasswordMail {...base} resetUrl="/reset" locale={locale} />
    ),
  ],
  [
    "password changed",
    (locale) => (
      <PasswordChangedMail
        {...base}
        changeTimestamp="now"
        ipAddress="1.1.1.1"
        deviceInfo="Browser"
        locale={locale}
      />
    ),
  ],
  [
    "new device",
    (locale) => (
      <NewDeviceLoginMail
        {...base}
        loginTimestamp="now"
        deviceInfo="Phone"
        browser="Safari"
        ipAddress="1.1.1.1"
        approximateLocation="Dhaka"
        secureAccountUrl="/secure"
        locale={locale}
      />
    ),
  ],
  [
    "suspicious",
    (locale) => (
      <SuspiciousLoginMail
        {...base}
        attemptTimestamp="now"
        ipAddress="1.1.1.1"
        location="Dhaka"
        deviceInfo="Phone"
        secureAccountUrl="/secure"
        locale={locale}
      />
    ),
  ],
  [
    "role changed",
    (locale) => (
      <RoleChangedMail
        {...base}
        oldRole="user"
        newRole="admin"
        changedBy="Jane"
        permissionsUrl="/permissions"
        locale={locale}
      />
    ),
  ],
  [
    "account locked",
    (locale) => (
      <AccountLockedMail
        {...base}
        lockTimestamp="now"
        failedAttempts={3}
        ipAddress="1.1.1.1"
        unlockUrl="/unlock"
        locale={locale}
      />
    ),
  ],
  [
    "contact received",
    (locale) => (
      <ContactReceivedMail {...base} replyWindowHours={24} locale={locale} />
    ),
  ],
  [
    "contact alert",
    (locale) => (
      <ContactAlertMail {...base} email="jane@example.com" locale={locale} />
    ),
    // Internal alert: it names the sender but greets nobody.
    { greets: false },
  ],
  [
    "notification",
    (locale) => (
      <NotificationMail
        {...base}
        title="Export ready"
        category="System"
        level="Info"
        locale={locale}
      />
    ),
  ],
];

describe("mail templates", () => {
  for (const locale of locales)
    for (const [name, element, { greets = true } = {}] of templates)
      it(`${name} renders in ${locale} without company voice`, async () => {
        const html = await render(element(locale));

        if (greets)
          expect(html).toContain(msg.mail_hello({ name: "Jane" }, { locale }));
        expect(html).toContain(`lang="${locale}"`);
        expect(html).toContain(locale === "ar" ? 'dir="rtl"' : 'dir="ltr"');
        expect(html).not.toMatch(/support team|our team|\bWe\b/);
      });
});
