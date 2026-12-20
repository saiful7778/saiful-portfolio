/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Column, Row, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";

export interface PasswordChangedMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  changeTimestamp: string;
  ipAddress: string;
  deviceInfo: string; // e.g., "Chrome on Windows"
  locale?: AppLocale | undefined;
}

export default function PasswordChangedMail({
  userName,
  appName,
  supportMail,
  changeTimestamp,
  ipAddress,
  deviceInfo,
  locale,
}: PasswordChangedMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_password_changed_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>
        {msg.mail_password_changed_title({}, { locale })}
      </EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_password_changed_body({ appName }, { locale })}</Text>

      <EmailInfoCard>
        <Row className="mb-2">
          <Column className="text-xs text-muted-foreground">
            {msg.mail_time({}, { locale })}
          </Column>
          <Column className="text-right text-xs font-bold text-foreground">
            {changeTimestamp}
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

      <Text className="text-sm font-semibold text-destructive">
        {msg.mail_password_changed_warning({}, { locale })}
      </Text>
    </EmailLayout>
  );
}

PasswordChangedMail.PreviewProps = {
  userName: "John Doe",
  appName: "App name",
  supportMail: "help@app-name.com",
  changeTimestamp: "Oct 25, 2023 at 10:45 AM",
  ipAddress: "192.168.1.105",
  deviceInfo: "Chrome on Windows",
  locale: "en",
} satisfies PasswordChangedMailProps;
