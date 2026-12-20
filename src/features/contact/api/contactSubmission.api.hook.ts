import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { formatOrpcError } from "#/oRPC/formatOrpcError";
import { orpcTQClient } from "#/oRPC/orpc";
import type { IApiHookInput } from "#/types/orpc.types";

export function useContactSubmissionCreate<TFieldNames>({
  onSuccess,
  onError,
  onRequestStart,
  onRequestEnd,
  onValidationErrors,
}: IApiHookInput<TFieldNames> = {}) {
  const toastId = "contact_submission_create_toast";
  return useMutation(
    orpcTQClient.contactSubmission.create.mutationOptions({
      onMutate: () => {
        toast.loading("Loading...", { id: toastId });
        onRequestStart?.();
      },
      onSuccess: ({ message }) => {
        toast.success(message, { id: toastId });
        onSuccess?.(message);
      },
      onError: (error) => {
        const { message, type, fieldErrors } =
          formatOrpcError<TFieldNames>(error);

        if (type === "validation" && fieldErrors) {
          onValidationErrors?.(fieldErrors);
        }

        toast.error(message, { id: toastId });
        onError?.(message);
      },
      onSettled: () => {
        onRequestEnd?.();
      },
    })
  );
}

export function useContactSubmissionReply({
  onSuccess,
  onError,
  onRequestStart,
  onRequestEnd,
}: Omit<IApiHookInput, "onValidationErrors"> = {}) {
  const toastId = "contact_submission_reply_toast";
  const queryClient = useQueryClient();

  return useMutation(
    orpcTQClient.contactSubmission.reply.mutationOptions({
      onMutate: () => {
        toast.loading("Sending reply...", { id: toastId });
        onRequestStart?.();
      },
      onSuccess: async ({ message }) => {
        toast.success(message, { id: toastId });

        await queryClient.invalidateQueries({
          queryKey: orpcTQClient.contactSubmission.list.queryKey({ input: {} }),
          exact: false,
        });

        onSuccess?.(message);
      },
      onError: (error) => {
        const { message } = formatOrpcError(error);
        toast.error(message, { id: toastId });
        onError?.(message);
      },
      onSettled: () => {
        onRequestEnd?.();
      },
    })
  );
}

export function useContactStatusUpdate({
  submissionId,
  onSuccess,
  onError,
  onRequestStart,
  onRequestEnd,
}: Omit<IApiHookInput, "onValidationErrors"> & { submissionId: string }) {
  const queryClient = useQueryClient();
  const toastId = "contact_status_toast";

  return useMutation(
    orpcTQClient.contactSubmission.updateStatus.mutationOptions({
      onMutate: () => {
        toast.loading("Updating...", { id: toastId });
        onRequestStart?.();
      },
      onSuccess: async ({ message }) => {
        toast.success(message, { id: toastId });
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: orpcTQClient.contactSubmission.details.queryKey({
              input: { submissionId },
            }),
            exact: true,
          }),
          queryClient.invalidateQueries({
            queryKey: orpcTQClient.contactSubmission.list.queryKey({
              input: {},
            }),
            exact: false,
          }),
        ]);
        onSuccess?.(message);
      },
      onError: (error) => {
        const { message } = formatOrpcError(error);
        toast.error(message, { id: toastId });
        onError?.(message);
      },
      onSettled: () => {
        onRequestEnd?.();
      },
    })
  );
}
