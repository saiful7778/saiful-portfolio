/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface EmailVerificationMailProps {
  userName: string;
  verifyUrl: string;
  appName: string;
  supportMail: string;
  userAgent?: string;
  ipAddress?: string;
  locale?: AppLocale | undefined;
}

export default function EmailVerificationMail({
  userName,
  verifyUrl,
  appName,
  supportMail,
  userAgent,
  ipAddress,
  locale,
}: EmailVerificationMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_verify_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_verify_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_verify_body({ appName }, { locale })}</Text>

      <Section className="my-6 text-center">
        <EmailButton href={verifyUrl}>
          {msg.mail_verify_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Section className="my-6">
        <Text className="text-sm text-muted-foreground">
          {msg.mail_fallback_link({}, { locale })}
        </Text>
        <EmailLink href={verifyUrl}>{verifyUrl}</EmailLink>
      </Section>

      {/* Security Context Block */}
      {(userAgent || ipAddress) && (
        <EmailInfoCard>
          <Text className="m-0 mb-1 text-xs font-bold text-muted-foreground">
            {msg.mail_verify_security({}, { locale })}
          </Text>
          {ipAddress && (
            <Text className="m-0 text-xs text-muted-foreground">
              {msg.mail_ip_address({}, { locale })}: {ipAddress}
            </Text>
          )}
          {userAgent && (
            <Text className="m-0 text-xs text-muted-foreground">
              {msg.mail_device({}, { locale })}: {userAgent}
            </Text>
          )}
          <Text className="m-0 mt-1 text-xs text-muted-foreground">
            {msg.mail_verify_expiry({}, { locale })}
          </Text>
        </EmailInfoCard>
      )}

      <Text className="mt-4 text-sm text-muted-foreground">
        {msg.mail_verify_ignore({}, { locale })}
      </Text>
    </EmailLayout>
  );
}

EmailVerificationMail.PreviewProps = {
  userName: "John Doe",
  verifyUrl: "http://localhost:3000/api/auth/verify-email",
  appName: "App Name",
  supportMail: "help@app-name.com",
  ipAddress: "192.168.0.0",
  userAgent:
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/[IP_ADDRESS] Safari/537.36",
  locale: "en",
} satisfies EmailVerificationMailProps;
