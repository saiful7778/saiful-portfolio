/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface ResetPasswordMailProps {
  userName: string;
  resetUrl: string;
  appName: string;
  supportMail: string;
  ipAddress?: string;
  locale?: AppLocale | undefined;
}

export default function ResetPasswordMail({
  userName,
  resetUrl,
  appName,
  supportMail,
  ipAddress,
  locale,
}: ResetPasswordMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_reset_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_reset_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_reset_body({ appName }, { locale })}</Text>

      <Section className="my-6 text-center">
        <EmailButton href={resetUrl}>
          {msg.mail_reset_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Section className="my-6">
        <Text className="text-sm text-muted-foreground">
          {msg.mail_fallback_link({}, { locale })}
        </Text>
        <EmailLink href={resetUrl}>{resetUrl}</EmailLink>
      </Section>

      <Text className="mb-0 text-sm text-muted-foreground">
        {msg.mail_reset_expiry({}, { locale })}
      </Text>

      {ipAddress && (
        <EmailInfoCard>
          <Text className="m-0 text-xs text-muted-foreground">
            {msg.mail_reset_request_ip({ ipAddress }, { locale })}
          </Text>
        </EmailInfoCard>
      )}

      <Text className="mt-4 text-sm text-muted-foreground">
        {msg.mail_reset_ignore({}, { locale })}
      </Text>
    </EmailLayout>
  );
}

ResetPasswordMail.PreviewProps = {
  userName: "John Doe",
  resetUrl: "http://localhost:3000/api/auth/reset-password",
  appName: "App Name",
  supportMail: "help@app-name.com",
  ipAddress: "192.168.0.1",
  locale: "en",
} satisfies ResetPasswordMailProps;
