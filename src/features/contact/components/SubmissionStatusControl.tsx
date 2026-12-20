import { Loader2 } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select";
import type { ContactSubmissionStatusEnumType } from "#/db/schemas/enums/zod-db-enums";

import { useContactStatusUpdate } from "../api/contactSubmission.api.hook";
import { SUBMISSION_STATUS_OPTIONS } from "./SubmissionStatusBadge";

/**
 * Move a submission between statuses.
 *
 * A plain select, not an optimistic one: the reply flow already sets `replied`
 * server-side, so this is a small correction rather than a high-rate action.
 * While saving, the trigger is disabled and shows a spinner in place of the
 * value, so nothing about the layout moves.
 */
export function SubmissionStatusControl({
  submissionId,
  status,
}: {
  submissionId: string;
  status: ContactSubmissionStatusEnumType;
}) {
  const { mutate, isPending } = useContactStatusUpdate({ submissionId });

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">Status</p>
        <p className="text-xs text-muted-foreground">
          Set to replied when you answer. Close it when the conversation ends.
        </p>
      </div>

      <Select
        value={status}
        disabled={isPending}
        onValueChange={(value) => {
          if (value) {
            mutate({
              submissionId,
              status: value,
            });
          }
        }}
      >
        <SelectTrigger
          aria-label="Submission status"
          aria-busy={isPending}
          className="w-40"
          size="sm"
        >
          {isPending ? (
            <span className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Saving
            </span>
          ) : (
            <SelectValue />
          )}
        </SelectTrigger>
        <SelectContent>
          {SUBMISSION_STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
