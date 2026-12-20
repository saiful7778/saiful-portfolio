import { cn } from "cn";

import { Status, StatusIndicator, StatusLabel } from "#/components/ui/status";
import type { StatusVariant } from "#/components/ui/status";
import type { ContactSubmissionStatusEnumType } from "#/db/schemas/enums/zod-db-enums";

/**
 * Status tone and wording for a contact submission.
 *
 * `new` carries the accent because it is the only state that needs action; the
 * rest deliberately recede so unanswered work is what draws the eye in a list.
 */
const STATUS_META: Record<
  ContactSubmissionStatusEnumType,
  { variant: StatusVariant; label: string }
> = {
  new: { variant: "info", label: "New" },
  in_review: { variant: "warning", label: "In review" },
  replied: { variant: "success", label: "Replied" },
  closed: { variant: "default", label: "Closed" },
};

export function SubmissionStatusBadge({
  status,
  className,
  /** Pulse the dot only for states that need attention. */
  showIndicator = true,
}: {
  status: ContactSubmissionStatusEnumType;
  className?: string | undefined;
  showIndicator?: boolean;
}) {
  const meta = STATUS_META[status];

  return (
    <Status variant={meta.variant} className={cn(className)}>
      {showIndicator && (
        <StatusIndicator
          className={cn(
            // The ping animation is decoration; respect reduced motion.
            "motion-reduce:before:animate-none",
            status !== "new" && "before:hidden"
          )}
        />
      )}
      <StatusLabel>{meta.label}</StatusLabel>
    </Status>
  );
}

/** Wording shared by the list filter and any future status control. */
// eslint-disable-next-line react-refresh/only-export-components
export const SUBMISSION_STATUS_OPTIONS = (
  Object.keys(STATUS_META) as Array<ContactSubmissionStatusEnumType>
).map((value) => ({ value, label: STATUS_META[value].label }));
