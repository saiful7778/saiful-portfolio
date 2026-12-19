/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Column, Row, Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface AccountLockedMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  lockTimestamp: string;
  failedAttempts: number;
  ipAddress: string;
  unlockUrl: string;
  locale?: AppLocale | undefined;
}

export default function AccountLockedMail({
  userName,
  appName,
  supportMail,
  lockTimestamp,
  failedAttempts,
  ipAddress,
  unlockUrl,
  locale,
}: AccountLockedMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_locked_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_locked_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>
        {msg.mail_locked_body(
          { failedAttempts: String(failedAttempts) },
          { locale }
        )}
      </Text>

      <EmailInfoCard>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_locked_on({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {lockTimestamp}
          </Column>
        </Row>
        <Row>
          <Column className="text-xs text-muted-foreground">
            {msg.mail_locked_ip({}, { locale })}
          </Column>
          <Column className="text-right font-mono text-xs font-bold text-foreground">
            {ipAddress}
          </Column>
        </Row>
      </EmailInfoCard>

      <Text>{msg.mail_locked_unlock_body({}, { locale })}</Text>

      <Section className="my-6 text-center">
        <EmailButton href={unlockUrl}>
          {msg.mail_locked_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Section className="my-6">
        <Text className="text-sm text-muted-foreground">
          {msg.mail_fallback_link({}, { locale })}
        </Text>
        <EmailLink href={unlockUrl}>{unlockUrl}</EmailLink>
      </Section>

      <Text className="mt-4 text-sm text-muted-foreground">
        {msg.mail_locked_help({}, { locale })}
      </Text>
    </EmailLayout>
  );
}

AccountLockedMail.PreviewProps = {
  userName: "John Doe",
  appName: "App name",
  supportMail: "help@app-name.com",
  lockTimestamp: "Oct 25, 2023 at 11:00 AM",
  failedAttempts: 5,
  ipAddress: "203.0.113.42",
  unlockUrl: "http://localhost:3000/dashboard",
  locale: "en",
} satisfies AccountLockedMailProps;
