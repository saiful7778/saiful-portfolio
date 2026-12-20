import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import type z from "zod";

import { InputField } from "#/components/form-fields/InputField";
import { TurnstileWidget } from "#/components/shared/TurnstileWidget";
import { ButtonSpinner } from "#/components/ui/button-spinner";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field";
import { Textarea } from "#/components/ui/textarea";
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
          Thanks for reaching out
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your message is with our team. We have sent a confirmation to your
          inbox, and someone will reply from our support address.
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
            label="Your name"
            placeholder="Jane Smith"
            autoComplete="name"
            disabled={isPending}
            requiredField
          />
          <InputField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            placeholder="jane@example.com"
            autoComplete="email"
            disabled={isPending}
            requiredField
          />
        </div>

        <InputField
          control={form.control}
          name="subject"
          label="Subject"
          placeholder="How can we help?"
          disabled={isPending}
          requiredField
        />

        <Controller
          control={form.control}
          name="message"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-message">
                Message
                <span className="text-destructive">*</span>
              </FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                rows={6}
                placeholder="Tell us what you need help with."
                disabled={isPending}
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>
                At least 10 characters. The more detail, the faster we can help.
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/*
          Honeypot. Hidden from sighted users and from screen readers, and
          never focusable, so an empty value is the expected human case.
        */}
        <div aria-hidden className="hidden">
          <label htmlFor="contact-website">Website</label>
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
          Send message
        </ButtonSpinner>
      </FieldGroup>
    </form>
  );
}
