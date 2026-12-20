/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailLayout } from "#/mail/components/EmailLayout";
import { EmailLink } from "#/mail/components/EmailLink";

export interface WelcomeMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  dashboardUrl: string;
  locale?: AppLocale | undefined;
}

export default function WelcomeMail({
  userName,
  appName,
  supportMail,
  dashboardUrl,
  locale,
}: WelcomeMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_welcome_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_welcome_title({}, { locale })}</EmailHeading>

      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>

      <Text>{msg.mail_welcome_body({}, { locale })}</Text>

      <Section className="my-6 text-center">
        <EmailButton href={dashboardUrl}>
          {msg.mail_welcome_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Section className="my-6">
        <Text className="text-sm text-muted-foreground">
          {msg.mail_fallback_link({}, { locale })}
        </Text>
        <EmailLink href={dashboardUrl}>{dashboardUrl}</EmailLink>
      </Section>
    </EmailLayout>
  );
}

WelcomeMail.PreviewProps = {
  userName: "Jane Smith",
  appName: "App name",
  supportMail: "help@app-name.com",
  dashboardUrl: "http://localhost:3000/dashboard",
  locale: "en",
} satisfies WelcomeMailProps;
