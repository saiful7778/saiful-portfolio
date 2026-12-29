import { caseStudyRouter } from "#/features/case-study/api/caseStudy.router";
import { contactSubmissionRouter } from "#/features/contact/api/contactSubmission.router";
import { projectRouter } from "#/features/project/api/project.router";
import { roleRouter } from "#/features/role/api/role.router";
import { userRouter } from "#/features/user/api/user.router";

export const router = {
  user: userRouter,
  role: roleRouter,
  contactSubmission: contactSubmissionRouter,
  caseStudy: caseStudyRouter,
  project: projectRouter,
};
