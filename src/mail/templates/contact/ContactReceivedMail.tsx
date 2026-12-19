/** @jsxRuntime automatic */
import { Section, Text } from "react-email";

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
}

/**
 * Confirmation that a contact form submission arrived.
 *
 * Sent from the system mailbox and intentionally kept out of the reply thread:
 * the conversation starts when a teammate answers from the support address.
 */
export default function ContactReceivedMail({
  appName,
  supportMail,
  name,
  subject,
  message,
  replyWindowHours,
}: ContactReceivedMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText="We received your message"
      supportMail={supportMail}
    >
      <EmailHeading>We received your message</EmailHeading>

      <Text>Hello {name},</Text>

      <Text>
        Thanks for contacting us. Your message has reached our team and someone
        will reply from {supportMail} within {replyWindowHours} hours.
      </Text>

      <EmailInfoCard>
        <Text className="mb-0 text-xs font-medium text-muted-foreground">
          Your subject
        </Text>
        <Text className="mb-0 font-medium">{subject}</Text>
      </EmailInfoCard>

      <Section className="my-4 border-l-2 border-solid border-border pl-3">
        <Text className="mb-0 text-sm whitespace-pre-wrap text-muted-foreground">
          {message}
        </Text>
      </Section>

      <Text className="text-sm text-muted-foreground">
        This is an automated confirmation, so replying to it will not reach a
        person. Please wait for our reply from {supportMail} before answering.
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
};
