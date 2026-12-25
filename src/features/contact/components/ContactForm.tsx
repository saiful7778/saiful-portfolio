import { useEffect, useState } from "react";

import * as msg from "#paraglide/messages";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type z from "zod";

import { InputField } from "#/components/form-fields/InputField";
import { TextareaField } from "#/components/form-fields/TextareaField";
import { TurnstileWidget } from "#/components/shared/TurnstileWidget";
import { ButtonSpinner } from "#/components/ui/button-spinner";
import { FieldGroup } from "#/components/ui/field";
import { useContactSubmissionCreate } from "#/features/contact/api/contactSubmission.api.hook";
import {
  CONTACT_TURNSTILE_ACTION,
  contactSubmissionCreateSchema,
} from "#/features/contact/contact.schema";
import { useTurnstile } from "#/hooks/use-turnstile";

type ContactFormInput = z.input<typeof contactSubmissionCreateSchema>;
type ContactFormOutput = z.output<typeof contactSubmissionCreateSchema>;

export function ContactForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const turnstile = useTurnstile();

  const form = useForm<ContactFormInput, unknown, ContactFormOutput>({
    resolver: zodResolver(contactSubmissionCreateSchema),
    defaultValues: {
      subject: "",
      name: "",
      email: "",
      phone: "",
      message: "",
      website: "",
    },
  });

  const { mutate, isPending } = useContactSubmissionCreate<
    keyof ContactFormOutput
  >({
    onSuccess: () => {
      setShowSuccess(true);
      form.reset();
      setStartedAt(Date.now());
    },
    onValidationErrors: (fields) => {
      fields.forEach(({ fieldName, message }) => {
        form.setError(fieldName, {
          message,
        });
      });
    },
    onRequestEnd: turnstile.reset,
  });

  useEffect(() => {
    if (!showSuccess) return;

    const timer = setTimeout(() => setShowSuccess(false), 8000);

    return () => clearTimeout(timer);
  }, [showSuccess]);

  const handleSubmit = form.handleSubmit((values) => {
    mutate({
      subject: values.subject,
      name: values.name,
      email: values.email,
      phone: values.phone,
      message: values.message,
      website: values.website,
      startedAt,
      turnstileToken: turnstile.token,
    });
  });

  if (showSuccess) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-muted/40 p-6 text-center"
      >
        <h2 className="font-heading text-lg font-medium">
          {msg.contact_success_title()}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {msg.contact_success_description()}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            control={form.control}
            name="name"
            label={msg.contact_name()}
            placeholder={msg.contact_name_placeholder()}
            autoComplete="name"
            disabled={isPending}
            requiredField
          />
          <InputField
            control={form.control}
            name="email"
            label={msg.contact_email()}
            type="email"
            placeholder={msg.contact_email_placeholder()}
            autoComplete="email"
            disabled={isPending}
            requiredField
          />
        </div>

        <InputField
          control={form.control}
          name="subject"
          label={msg.contact_subject()}
          placeholder={msg.contact_subject_placeholder()}
          disabled={isPending}
          requiredField
        />

        <TextareaField
          control={form.control}
          name="message"
          label={msg.contact_message()}
          description={msg.contact_message_description()}
          rows={6}
          placeholder={msg.contact_message_placeholder()}
          disabled={isPending}
          requiredField
        />

        {/*
          Honeypot. Hidden from sighted users and from screen readers, and
          never focusable, so an empty value is the expected human case.
        */}
        <div aria-hidden className="hidden">
          <label htmlFor="contact-website">{msg.contact_website()}</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...form.register("website")}
          />
        </div>

        <TurnstileWidget
          key={turnstile.widgetKey}
          action={CONTACT_TURNSTILE_ACTION}
          onToken={turnstile.setToken}
        />

        <ButtonSpinner
          type="submit"
          size="lg"
          className="w-full"
          isLoading={isPending}
          disabled={turnstile.enabled && !turnstile.token}
        >
          {msg.contact_submit_btn()}
        </ButtonSpinner>
      </FieldGroup>
    </form>
  );
}
