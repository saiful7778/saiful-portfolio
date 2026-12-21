/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { render, toPlainText } from "react-email";

import { MailError } from "../mail.error";
import type {
  MailConfig,
  MailServiceConfig,
  QueueMailResult,
} from "../mail.types";
import { QueueMailService } from "../producer/mailQueue.producer";
import type { IQueueMailService } from "../producer/mailQueue.producer";
import {
  AccountLockedMail,
  ContactAlertMail,
  ContactReceivedMail,
  EmailVerificationMail,
  NewDeviceLoginMail,
  NotificationMail,
  PasswordChangedMail,
  ResetPasswordMail,
  RoleChangedMail,
  SuspiciousLoginMail,
  WelcomeMail,
} from "../templates";
import type {
  AccountLockedMailProps,
  ContactAlertMailProps,
  ContactReceivedMailProps,
  EmailVerificationMailProps,
  NewDeviceLoginMailProps,
  NotificationMailProps,
  PasswordChangedMailProps,
  ResetPasswordMailProps,
  RoleChangedMailProps,
  SuspiciousLoginMailProps,
  WelcomeMailProps,
} from "../templates";
import type { SendMailOption } from "../transport/mailTransport.types";

/** Options for a templated mail: transport options plus the template's props. */
type MailTemplateOptions<TProps> = Omit<
  SendMailOption,
  "from" | "subject" | "text" | "html"
> &
  Omit<TProps, "appName" | "supportMail">;

export interface IMailService extends IQueueMailService {
  sendWelcomeMail: (
    options: MailTemplateOptions<WelcomeMailProps>
  ) => Promise<QueueMailResult>;

  sendEmailVerificationMail: (
    options: MailTemplateOptions<EmailVerificationMailProps>
  ) => Promise<QueueMailResult>;

  sendPasswordResetMail: (
    options: MailTemplateOptions<ResetPasswordMailProps>
  ) => Promise<QueueMailResult>;

  sendPasswordChangedMail: (
    options: MailTemplateOptions<PasswordChangedMailProps>
  ) => Promise<QueueMailResult>;

  sendNewDeviceLoginMail: (
    options: MailTemplateOptions<NewDeviceLoginMailProps>
  ) => Promise<QueueMailResult>;

  sendSuspiciousLoginMail: (
    options: MailTemplateOptions<SuspiciousLoginMailProps>
  ) => Promise<QueueMailResult>;

  sendRoleChangedMail: (
    options: MailTemplateOptions<RoleChangedMailProps>
  ) => Promise<QueueMailResult>;

  sendAccountLockedMail: (
    options: MailTemplateOptions<AccountLockedMailProps>
  ) => Promise<QueueMailResult>;

  sendNotificationMail: (
    options: MailTemplateOptions<NotificationMailProps>
  ) => Promise<QueueMailResult>;

  sendContactReceivedMail: (
    options: MailTemplateOptions<ContactReceivedMailProps>
  ) => Promise<QueueMailResult>;

  sendContactAlertMail: (
    options: MailTemplateOptions<ContactAlertMailProps>
  ) => Promise<QueueMailResult>;
}

export class MailService extends QueueMailService implements IMailService {
  private readonly mailConfig: MailConfig;

  constructor(config: MailServiceConfig) {
    super(config);
    this.mailConfig = config.mailConfig;
  }

  public async sendMailTemplate(
    from: string,
    to: string | Array<string>,
    subject: string,
    component: React.ReactNode,
    isSystemMail: boolean = true,
    options: Partial<Omit<SendMailOption, "from" | "to" | "subject">> = {}
  ): Promise<QueueMailResult> {
    let html: string;
    let text: string;

    try {
      html = await render(component);
      text = toPlainText(html);
    } catch (error) {
      if (error instanceof MailError) throw error;

      throw new MailError(
        error instanceof Error
          ? error.message
          : "Failed to render mail template",
        "MAIL_TEMPLATE_RENDER_FAILED",
        500,
        { subject, to }
      );
    }

    return this.sendMail(
      {
        ...options,
        from,
        to,
        subject,
        text,
        html,
      },
      isSystemMail
    );
  }

  public async sendWelcomeMail({
    to,
    ...options
  }: MailTemplateOptions<WelcomeMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_welcome(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <WelcomeMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendEmailVerificationMail({
    to,
    ...options
  }: MailTemplateOptions<EmailVerificationMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_verify_email(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <EmailVerificationMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendPasswordResetMail({
    to,
    ...options
  }: MailTemplateOptions<ResetPasswordMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_reset_password(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <ResetPasswordMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendPasswordChangedMail({
    to,
    ...options
  }: MailTemplateOptions<PasswordChangedMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_password_changed(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <PasswordChangedMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendNewDeviceLoginMail({
    to,

    ...options
  }: MailTemplateOptions<NewDeviceLoginMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_new_device_login(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <NewDeviceLoginMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendSuspiciousLoginMail({
    to,
    ...options
  }: MailTemplateOptions<SuspiciousLoginMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_suspicious_login(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <SuspiciousLoginMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendRoleChangedMail({
    to,
    ...options
  }: MailTemplateOptions<RoleChangedMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_role_changed(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <RoleChangedMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendAccountLockedMail({
    to,
    ...options
  }: MailTemplateOptions<AccountLockedMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_account_locked(
        { appName: this.mailConfig.appName },
        { locale: options.locale }
      ),
      <AccountLockedMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  public async sendNotificationMail({
    to,
    ...options
  }: MailTemplateOptions<NotificationMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      // The notification title is the subject: it is what the user already
      // saw in-app, so the mail is recognisable in the inbox.
      options.title,
      <NotificationMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  /**
   * Confirm a contact form submission.
   *
   * Sent from the system mailbox with no `threadId`: the reply conversation is
   * created later, when a teammate answers from the support address.
   */
  public async sendContactReceivedMail({
    to,
    ...options
  }: MailTemplateOptions<ContactReceivedMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_contact_received(
        { subject: options.subject },
        { locale: options.locale }
      ),
      <ContactReceivedMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }

  /**
   * Alert the site owner about a contact form submission.
   *
   * The owner's inbox is the `to`; callers pass the visitor's address as
   * `replyTo` so answering from the inbox reaches them directly.
   */
  public async sendContactAlertMail({
    to,
    ...options
  }: MailTemplateOptions<ContactAlertMailProps>): Promise<QueueMailResult> {
    return this.sendMailTemplate(
      `${msg.site_name()} <${this.mailConfig.systemMail}>`,
      to,
      msg.mail_subject_contact_alert(
        { subject: options.subject },
        { locale: options.locale }
      ),
      <ContactAlertMail
        appName={this.mailConfig.appName}
        supportMail={this.mailConfig.supportMail}
        {...options}
      />,
      true,
      options
    );
  }
}
