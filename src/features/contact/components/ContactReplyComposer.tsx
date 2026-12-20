import { useRef } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";

import { InputField } from "#/components/form-fields/InputField";
import { ButtonSpinner } from "#/components/ui/button-spinner";
import { Field, FieldGroup, FieldLabel } from "#/components/ui/field";
import { useContactSubmissionReply } from "#/features/contact/api/contactSubmission.api.hook";
import { EmailComposer } from "#/mail/components/EmailComposer";
import type { EmailComposerRef } from "#/mail/components/EmailComposer";

const replyCreateSchema = z.object({
  subject: z.string(),
});
type ReplyCreateType = z.infer<typeof replyCreateSchema>;

interface ContactReplyComposerProps {
  submissionId: string;
  onSent?: () => void;
}

export function ContactReplyComposer({
  submissionId,
  onSent,
}: ContactReplyComposerProps) {
  const composerRef = useRef<EmailComposerRef | null>(null);

  const form = useForm<ReplyCreateType>({
    resolver: zodResolver(replyCreateSchema),
    defaultValues: {
      subject: "",
    },
  });

  const { mutate, isPending } = useContactSubmissionReply({
    onSuccess: () => onSent?.(),
  });

  const sendReply = async (values: ReplyCreateType) => {
    const email = await composerRef.current?.getEmail();
    if (!email?.text.trim()) {
      toast.error("Write a message before sending");
      return;
    }

    mutate({
      submissionId,
      subject: values.subject,
      text: email.text,
      html: email.html,
    });
  };

  return (
    <form
      onSubmit={(event) => {
        void form.handleSubmit(sendReply)(event);
      }}
    >
      <FieldGroup>
        <InputField
          control={form.control}
          name="subject"
          label="Subject"
          disabled={isPending}
        />

        <Field>
          <FieldLabel>Message</FieldLabel>
          <EmailComposer
            ref={composerRef}
            aria-label="Message"
            editable={!isPending}
          />
        </Field>

        <ButtonSpinner type="submit" isLoading={isPending}>
          Send reply
        </ButtonSpinner>
      </FieldGroup>
    </form>
  );
}
