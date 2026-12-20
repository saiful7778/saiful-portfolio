/** @jsxRuntime automatic */
import * as msg from "#paraglide/messages";
import { Column, Row, Section, Text } from "react-email";

import type { AppLocale } from "#/lib/i18n";
import { EmailButton } from "#/mail/components/EmailButton";
import { EmailHeading } from "#/mail/components/EmailHeading";
import { EmailInfoCard } from "#/mail/components/EmailInfoCard";
import { EmailLayout } from "#/mail/components/EmailLayout";

export interface RoleChangedMailProps {
  userName: string;
  appName: string;
  supportMail: string;
  oldRole: string;
  newRole: string;
  changedBy: string;
  permissionsUrl: string;
  locale?: AppLocale | undefined;
}

export default function RoleChangedMail({
  userName,
  appName,
  supportMail,
  oldRole,
  newRole,
  changedBy,
  permissionsUrl,
  locale,
}: RoleChangedMailProps) {
  return (
    <EmailLayout
      appName={appName}
      previewText={msg.mail_role_title({}, { locale })}
      supportMail={supportMail}
      locale={locale}
    >
      <EmailHeading>{msg.mail_role_title({}, { locale })}</EmailHeading>
      <Text>{msg.mail_hello({ name: userName }, { locale })}</Text>
      <Text>{msg.mail_role_body({ appName, changedBy }, { locale })}</Text>

      <EmailInfoCard>
        <Row>
          <Column>
            <Text className="m-0 mb-1 text-xs text-muted-foreground">
              {msg.mail_role_previous({}, { locale })}
            </Text>
            <Text className="m-0 text-sm font-semibold text-muted-foreground line-through">
              {oldRole}
            </Text>
          </Column>
          <Column className="px-4">
            <Text className="m-0 text-sm">→</Text>
          </Column>
          <Column>
            <Text className="m-0 mb-1 text-xs text-muted-foreground">
              {msg.mail_role_new({}, { locale })}
            </Text>
            <Text className="m-0 text-sm font-semibold text-foreground">
              {newRole}
            </Text>
          </Column>
        </Row>
      </EmailInfoCard>

      <Section className="my-6 text-center">
        <EmailButton href={permissionsUrl}>
          {msg.mail_role_cta({}, { locale })}
        </EmailButton>
      </Section>

      <Text className="text-sm text-muted-foreground">
        {msg.mail_role_help({}, { locale })}
      </Text>
    </EmailLayout>
  );
}
RoleChangedMail.PreviewProps = {
  userName: "John Doe",
  appName: "App name",
  supportMail: "help@app-name.com",
  oldRole: "User",
  newRole: "System Admin",
  changedBy: "Super Admin",
  permissionsUrl: "https://localhost:3000/dashboard/permissions",
  locale: "en",
} satisfies RoleChangedMailProps;
