/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Column, Row, Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface NewDeviceLoginMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  loginTimestamp: string;
  deviceInfo: string;
  browser: string;
  ipAddress: string;
  approximateLocation: string;
  secureAccountUrl: string;
  locale?: AppLocale | undefined;
}

export default function NewDeviceLoginMail({
  userName,
  appName,
  supportMail,
  loginTimestamp,
  deviceInfo,
  browser,
  ipAddress,
  approximateLocation,
  secureAccountUrl,
  locale,
}: NewDeviceLoginMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_new_device_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_new_device_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_new_device_body({ appName }, { locale })}</Text>

      <EmailInfoCard>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_when({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {loginTimestamp}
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
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_browser({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {browser}
          </Column>
        </Row>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_location({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {approximateLocation}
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

      <Text className="text-sm text-muted-foreground">
        {msg.mail_new_device_unknown({}, { locale })}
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

NewDeviceLoginMail.PreviewProps = {
  userName: "John Doe",
  appName: "App name",
  supportMail: "help@app-name.com",
  loginTimestamp: "Oct 25, 2023 at 9:15 AM",
  deviceInfo: "MacBook Pro",
  browser: "Safari 17 on macOS",
  ipAddress: "74.125.224.72",
  approximateLocation: "Mountain View, CA",
  secureAccountUrl: "http://localhost:3000/dashboard/settings/reset-password",
  locale: "en",
} satisfies NewDeviceLoginMailProps;
