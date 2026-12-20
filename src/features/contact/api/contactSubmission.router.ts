import {
  contactSubmissionImpl,
  createSubmissionProcedure,
  listSubmissionProcedure,
  replyToSubmissionProcedure,
  submissionDetailsProcedure,
  updateSubmissionStatusProcedure,
} from "./contactSubmission.procedure";

export const contactSubmissionRouter = contactSubmissionImpl.router({
  create: createSubmissionProcedure,
  list: listSubmissionProcedure,
  details: submissionDetailsProcedure,
  reply: replyToSubmissionProcedure,
  updateStatus: updateSubmissionStatusProcedure,
});
