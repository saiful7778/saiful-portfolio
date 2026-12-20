/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Column, Row, Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface SuspiciousLoginMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  attemptTimestamp: string;
  ipAddress: string;
  location: string; // e.g., "Lagos, Nigeria"
  deviceInfo: string;
  secureAccountUrl: string;
  locale?: AppLocale | undefined;
}

export default function SuspiciousLoginMail({
  userName,
  appName,
  supportMail,
  attemptTimestamp,
  ipAddress,
  location,
  deviceInfo,
  secureAccountUrl,
  locale,
}: SuspiciousLoginMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_suspicious_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_suspicious_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_suspicious_body({ appName }, { locale })}</Text>

      <EmailInfoCard>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_suspicious_attempted_on({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {attemptTimestamp}
          </Column>
        </Row>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_location({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {location}
          </Column>
        </Row>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_device({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {deviceInfo}
          </Column>
        </Row>
        <Row>
          <Column className="text-xs text-muted-foreground">
            {msg.mail_ip_address({}, { locale })}
          </Column>
          <Column className="text-right font-mono text-xs font-bold text-foreground">
            {ipAddress}
          </Column>
        </Row>
      </EmailInfoCard>

      <Text className="text-sm font-semibold text-foreground">
        {msg.mail_suspicious_question({}, { locale })}
      </Text>

      <Section className="my-6 text-center">
        <EmailButton href={secureAccountUrl}>
          {msg.mail_secure_account_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Section className="my-6">
        <Text className="text-sm text-muted-foreground">
          {msg.mail_fallback_link({}, { locale })}
        </Text>
        <EmailLink href={secureAccountUrl}>{secureAccountUrl}</EmailLink>
      </Section>
    </EmailLayout>
  );
}

SuspiciousLoginMail.PreviewProps = {
  userName: "John Doe",
  appName: "App name",
  supportMail: "help@app-name.com",
  attemptTimestamp: "Oct 25, 2023 at 2:30 AM",
  ipAddress: "102.89.23.11",
  location: "Lagos, Nigeria",
  deviceInfo: "Firefox on Linux",
  secureAccountUrl: "http://localhost:3000/security/lock",
  locale: "en",
} satisfies SuspiciousLoginMailProps;
