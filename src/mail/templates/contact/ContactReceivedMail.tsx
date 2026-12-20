/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";

export interface ContactReceivedMailProps {
  appName: string;
  supportMail: string;
  /** Name as typed into the form. */
  name: string;
  subject: string;
  /** The original message, echoed back so the thread is self-contained. */
  message: string;
  /** Not a reply thread: this comes from the no-reply mailbox. */
  replyWindowHours: number;
  locale?: AppLocale | undefined;
}

/**
 * Confirmation that a contact form submission arrived.
 *
 * Sent from the system mailbox and intentionally kept out of the reply thread:
 * the conversation starts when the reply comes from the support address.
 */
export default function ContactReceivedMail({
  appName,
  supportMail,
  name,
  subject,
  message,
  replyWindowHours,
  locale,
}: ContactReceivedMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_contact_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_contact_title({}, { locale })}</EmailHeading>

      <Text>{msg.mail_hello({ name }, { locale })}</Text>

      <Text>
        {msg.mail_contact_body(
          { supportMail, replyWindowHours: String(replyWindowHours) },
          { locale }
        )}
      </Text>

      <EmailInfoCard>
        <Text className="mb-0 text-xs font-medium text-muted-foreground">
          {msg.mail_contact_your_subject({}, { locale })}
        </Text>
        <Text className="mb-0 font-medium">{subject}</Text>
      </EmailInfoCard>

      <Section className="my-4 border-l-2 border-solid border-border pl-3">
        <Text className="mb-0 text-sm whitespace-pre-wrap text-muted-foreground">
          {message}
        </Text>
      </Section>

      <Text className="text-sm text-muted-foreground">
        {msg.mail_contact_auto({ supportMail }, { locale })}
      </Text>
    </EmailLayout>
  );
}

ContactReceivedMail.PreviewProps = {
  appName: "App name",
  supportMail: "help@app-name.com",
  name: "Jane Smith",
  subject: "Question about my invoice",
  message: "Hi, I was charged twice this month and would like a refund.",
  replyWindowHours: 24,
  locale: "en",
} satisfies ContactReceivedMailProps;
