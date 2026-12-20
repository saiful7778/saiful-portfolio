import { cn } from "cn";
import { format, formatDistanceToNowStrict } from "date-fns";
import { Mail, Phone } from "lucide-react";

import { Badge } from "#/components/ui/badge";

import type { SubmissionDetailsContractType } from "../api/contactSubmission.contract";
import { ContactReplyComposer } from "./ContactReplyComposer";
import { SubmissionStatusBadge } from "./SubmissionStatusBadge";

type Details = SubmissionDetailsContractType["output"]["data"];

function ReplyBubble({
  direction,
  body,
  authorName,
  createdAt,
}: Details["replies"][number]) {
  const outbound = direction === "outbound";

  return (
    <li className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium">
          {outbound ? (authorName ?? "Support") : "Customer"}
          <span className="ml-1.5 font-normal text-muted-foreground">
            {direction === "outbound" ? "replied" : "wrote"}
          </span>
        </span>
        <time
          dateTime={new Date(createdAt).toISOString()}
          title={format(new Date(createdAt), "dd MMM, yyyy hh:mm aa")}
          className="text-xs whitespace-nowrap text-muted-foreground"
        >
          {formatDistanceToNowStrict(new Date(createdAt), { addSuffix: true })}
        </time>
      </div>
      <div
        className={cn(
          "rounded-lg border px-3.5 py-3 text-sm whitespace-pre-wrap",
          outbound
            ? "border-border bg-muted/50"
            : "border-primary/20 bg-primary/5"
        )}
      >
        {body ?? <span className="text-muted-foreground">No text content</span>}
      </div>
    </li>
  );
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 text-muted-foreground" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="text-sm wrap-break-word">{children}</dd>
      </div>
    </div>
  );
}

/**
 * Submission detail and reply.
 *
 * Layout follows the reading order of a support agent: who wrote it, what they
 * said, what has been said back, then the box to answer in. The reply form is
 * always visible rather than behind a tab — on a support inbox, answering is
 * the primary action, and hiding it added a click for no benefit.
 */
export function SubmissionDetails({
  data,
  statusControl,
}: {
  data: Details;
  statusControl?: React.ReactNode;
}) {
  const { submission, replies } = data;
  const awaitingReply = submission.status === "new";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
      <div className="space-y-5">
        <section className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <SubmissionStatusBadge status={submission.status} />
              {submission.isBot && (
                <Badge variant="destructive">Flagged as suspect</Badge>
              )}
            </div>
            <time
              dateTime={new Date(submission.createdAt).toISOString()}
              className="text-xs text-muted-foreground"
            >
              {formatDistanceToNowStrict(new Date(submission.createdAt), {
                addSuffix: true,
              })}
            </time>
          </div>

          <div className="space-y-1">
            <h2 className="font-heading text-lg leading-snug font-medium text-balance">
              {submission.subject}
            </h2>
            <p className="text-sm text-muted-foreground">
              from {submission.submitter.name}
            </p>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            <DetailRow icon={<Mail className="size-4" />} label="Email">
              <a href={`mailto:${submission.submitter.email}`} className="link">
                {submission.submitter.email}
              </a>
            </DetailRow>
            {submission.submitter.phone && (
              <DetailRow icon={<Phone className="size-4" />} label="Phone">
                <a href={`tel:${submission.submitter.phone}`} className="link">
                  {submission.submitter.phone}
                </a>
              </DetailRow>
            )}
          </dl>

          <div className="rounded-lg border border-border bg-muted/40 p-4">
            <p className="text-sm whitespace-pre-wrap">{submission.message}</p>
          </div>

          {submission.isBot && submission.botReason && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-destructive">
                Automatic flag:
              </span>{" "}
              {submission.botReason.replaceAll("_", " ")}. Confirm before
              replying — flagged messages are still stored for review.
            </p>
          )}

          {statusControl}
        </section>

        <section
          aria-labelledby="conversation-heading"
          className="space-y-3 rounded-xl border border-border bg-card p-5"
        >
          <h3
            id="conversation-heading"
            className="font-heading text-sm font-medium"
          >
            Conversation
            <span className="ml-2 font-normal text-muted-foreground">
              {replies.length === 0
                ? "no messages yet"
                : `${replies.length} message${replies.length === 1 ? "" : "s"}`}
            </span>
          </h3>

          {replies.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {awaitingReply
                ? "Nothing sent yet. Your reply below starts the thread, and the customer can answer it."
                : "No messages recorded on this submission."}
            </p>
          ) : (
            <ol className="space-y-5">
              {replies.map((reply) => (
                <ReplyBubble key={reply.id} {...reply} />
              ))}
            </ol>
          )}
        </section>
      </div>

      <aside className="lg:sticky lg:top-4 lg:self-start">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 font-heading text-sm font-medium">
            {awaitingReply ? "Reply to this message" : "Send another reply"}
          </h3>
          <ContactReplyComposer submissionId={submission.id} />
        </div>
      </aside>
    </div>
  );
}
