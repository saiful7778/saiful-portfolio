import {
  caseStudyDetailsProcedure,
  caseStudyImpl,
  listCaseStudyCategoriesProcedure,
  listCaseStudyProcedure,
} from "./caseStudy.procedure";

export const caseStudyRouter = caseStudyImpl.router({
  list: listCaseStudyProcedure,
  categories: listCaseStudyCategoriesProcedure,
  details: caseStudyDetailsProcedure,
});
