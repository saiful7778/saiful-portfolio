/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";

export interface ContactAlertMailProps {
  appName: string;
  supportMail: string;
  /** Name as typed into the form. */
  name: string;
  email: string;
  phone?: string | undefined;
  subject: string;
  message: string;
  locale?: AppLocale | undefined;
}

/**
 * Internal alert for a contact form submission.
 *
 * Sent to the site owner instead of the visitor; the service call sets the
 * visitor's address as `Reply-To`, so answering reaches them directly.
 */
export default function ContactAlertMail({
  appName,
  supportMail,
  name,
  email,
  phone,
  subject,
  message,
  locale,
}: ContactAlertMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_contact_alert_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>
        {msg.mail_contact_alert_title({}, { locale })}
      </EmailHeading>

      <EmailInfoCard>
        <Text className="m-0 mb-1 text-xs text-muted-foreground">
          {msg.mail_contact_alert_from({}, { locale })}
        </Text>
        <Text className="m-0 text-sm font-semibold">
          {name} · {email}
        </Text>
        {phone ? (
          <Text className="m-0 mt-1 text-sm text-muted-foreground">
            {phone}
          </Text>
        ) : null}

        <Text className="mt-3 mb-1 text-xs text-muted-foreground">
          {msg.mail_contact_alert_subject({}, { locale })}
        </Text>
        <Text className="m-0 text-sm font-semibold">{subject}</Text>
      </EmailInfoCard>

      <Section className="my-4 border-l-2 border-solid border-border pl-3">
        <Text className="mb-0 text-sm whitespace-pre-wrap text-muted-foreground">
          {message}
        </Text>
      </Section>
    </EmailLayout>
  );
}

ContactAlertMail.PreviewProps = {
  appName: "App name",
  supportMail: "help@app-name.com",
  name: "Jane Smith",
  email: "jane@example.com",
  phone: "+880 1700 000000",
  subject: "Question about my invoice",
  message: "Hi, I was charged twice this month and would like a refund.",
  locale: "en",
} satisfies ContactAlertMailProps;
